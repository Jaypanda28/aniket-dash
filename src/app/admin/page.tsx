import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { readDatabase } from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

async function AdminGate() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const db = await readDatabase();
  return <AdminDashboardClient initialData={db} adminEmail={session.email} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F6F9] flex items-center justify-center text-sm font-semibold text-[#142D50]">
          Loading Secure Admin Dashboard...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
