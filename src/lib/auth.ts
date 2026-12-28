import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "dr_aniket_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "admin@draniketdash.in").trim().toLowerCase();
}

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "DrAniket@2026";
}

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    "jovix-dr-aniket-dash-scb-cuttack-psychiatry-portfolio-secret-key"
  );
}

interface SessionPayload {
  email: string;
  role: "admin";
  exp: number;
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getAuthSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function verifyCredentials(email: string, password: string): boolean {
  const expectedEmail = getAdminEmail();
  const expectedPass = getAdminPassword();
  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedEmail !== expectedEmail) {
    return false;
  }

  const a = Buffer.from(password, "utf-8");
  const b = Buffer.from(expectedPass, "utf-8");
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(email: string): string {
  const payload: SessionPayload = {
    email: email.trim().toLowerCase(),
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf-8").toString(
    "base64url"
  );
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return null;

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig, "utf-8");
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf-8")
    ) as SessionPayload;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    if (parsed.role !== "admin") return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdminApi(): Promise<SessionPayload | null> {
  return getAdminSession();
}
