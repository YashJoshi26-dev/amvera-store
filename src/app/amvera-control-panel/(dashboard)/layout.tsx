import type { Metadata } from "next";
import type { ReactNode } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import AdminNav from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  title: "AMVERA Owner Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 lg:px-8">
     <h1 className="mb-6 font-display text-3xl font-semibold text-forest-950">
  AMVERA Owner Panel
</h1>
      <AdminGuard>
        <AdminNav />
        {children}
      </AdminGuard>
    </div>
  );
}