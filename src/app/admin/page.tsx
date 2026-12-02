import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getAdminStats,
  listAllCategories,
  listAdminArticles,
} from "@/lib/news-db";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Editorial Studio | VRA Associates",
  robots: { index: false, follow: false },
};

async function AdminAuthenticatedWorkspace() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const initialArticles = listAdminArticles({ status: "all" });
  const initialTrashArticles = listAdminArticles({ onlyDeleted: true });
  const initialCategories = listAllCategories();
  const initialStats = getAdminStats();

  return (
    <AdminDashboardClient
      user={session}
      initialArticles={initialArticles}
      initialTrashArticles={initialTrashArticles}
      initialCategories={initialCategories}
      initialStats={initialStats}
    />
  );
}

export default function AdminStudioPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "100vh", background: "#f4f1ea", color: "#17243a", display: "grid", placeItems: "center", fontFamily: "sans-serif" }}>
          Loading Editorial Studio workspace...
        </div>
      }
    >
      <AdminAuthenticatedWorkspace />
    </Suspense>
  );
}
