import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const metadata: Metadata = {
  title: "Editorial Studio Sign In",
  robots: { index: false, follow: false },
};

async function AdminLoginGate() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }
  return <AdminLoginClient />;
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "100vh", background: "#101a2b", color: "#faf9f6", display: "grid", placeItems: "center" }}>
          Loading Editorial Studio...
        </div>
      }
    >
      <AdminLoginGate />
    </Suspense>
  );
}
