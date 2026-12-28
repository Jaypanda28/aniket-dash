import { promises as fs } from "node:fs";
import path from "node:path";
import type { CmsDatabase } from "./types";
import { INITIAL_CMS_DATA } from "./seed-data";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "cms-db.json");

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureDbFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(
      DB_PATH,
      JSON.stringify(INITIAL_CMS_DATA, null, 2),
      "utf-8"
    );
  }
}

export async function readDatabase(): Promise<CmsDatabase> {
  await ensureDbFile();
  const raw = await fs.readFile(DB_PATH, "utf-8");
  const parsed = JSON.parse(raw) as Partial<CmsDatabase>;

  // Merge safely with initial defaults so schema additions never break existing files
  return {
    ...INITIAL_CMS_DATA,
    ...parsed,
    profile: {
      ...INITIAL_CMS_DATA.profile,
      ...(parsed.profile ?? {}),
      socialLinks: {
        ...INITIAL_CMS_DATA.profile.socialLinks,
        ...(parsed.profile?.socialLinks ?? {}),
      },
    },
    seo: {
      ...INITIAL_CMS_DATA.seo,
      ...(parsed.seo ?? {}),
    },
    siteContent: {
      ...INITIAL_CMS_DATA.siteContent,
      ...(parsed.siteContent ?? {}),
    },
    expertise: parsed.expertise ?? INITIAL_CMS_DATA.expertise,
    education: parsed.education ?? INITIAL_CMS_DATA.education,
    experience: parsed.experience ?? INITIAL_CMS_DATA.experience,
    publications: parsed.publications ?? INITIAL_CMS_DATA.publications,
    academicContributions:
      parsed.academicContributions ?? INITIAL_CMS_DATA.academicContributions,
    gallery: parsed.gallery ?? INITIAL_CMS_DATA.gallery,
    blogPosts: parsed.blogPosts ?? INITIAL_CMS_DATA.blogPosts,
    appointments: parsed.appointments ?? [],
    contacts: parsed.contacts ?? [],
  };
}

export async function mutateDatabase<T>(
  mutator: (db: CmsDatabase) => Promise<T> | T
): Promise<T> {
  const run = writeQueue.then(async () => {
    const db = await readDatabase();
    const result = await mutator(db);
    const tmpPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf-8");
    await fs.rename(tmpPath, DB_PATH);
    return result;
  });

  writeQueue = run.catch(() => undefined);
  return run;
}

export function generateTrackingCode(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `AD-${year}-${random}`;
}
