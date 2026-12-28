"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, LogIn } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@draniketdash.in");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error during sign-in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#102541] via-[#142D50] to-[#0C1C33] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border-2 border-[#D6AA46]/60 p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BrandMark className="h-14 w-14" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6AA46]">
              Secure Content Management
            </div>
            <h1 className="font-serif-display text-2xl font-bold text-[#142D50] mt-1">
              Dr. Aniket Dash — Admin Portal
            </h1>
            <p className="text-xs text-[#64748B] mt-1">
              Manage clinical profile, publications, gallery, articles, and
              patient enquiries.
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
              Administrator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9] px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9] px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#142D50] border-2 border-[#D6AA46] py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#102541] disabled:opacity-60 transition"
          >
            <LogIn className="w-4 h-4 text-[#E9C66F]" />
            <span>{loading ? "Signing In..." : "Sign In to Dashboard"}</span>
          </button>
        </form>

        <div className="rounded-xl bg-[#EAF3FC] border border-[#DCE4ED] p-3.5 text-[11px] text-[#263B55] flex items-start gap-2">
          <Lock className="w-4 h-4 text-[#D6AA46] shrink-0 mt-0.5" />
          <span>
            Configure credentials via <code className="font-mono">ADMIN_EMAIL</code>{" "}
            and <code className="font-mono">ADMIN_PASSWORD</code> in{" "}
            <code className="font-mono">.env.local</code>.
          </span>
        </div>

        <div className="text-center pt-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D50] hover:text-[#D6AA46]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
