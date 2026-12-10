"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";

export default function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const status = useAuth((s) => s.status);
  const user = useAuth((s) => s.user);

  useEffect(() => {
    if (status === "guest") router.replace("/login");
  }, [status, router]);

  if (status !== "authed") {
    return <div className="h-48 animate-pulse rounded-2xl bg-cream-100" />;
  }

  if (user?.role !== "admin") {
    return (
      <p role="alert" className="py-16 text-center text-forest-700">
        You do not have access to this page.
      </p>
    );
  }

  return <>{children}</>;
}