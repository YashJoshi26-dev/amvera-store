
"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";
import { OWNER_EMAIL } from "@/lib/admin";

export default function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();

  const status = useAuth((s) => s.status);
  const user = useAuth((s) => s.user);
  const refresh = useAuth((s) => s.refresh);

  useEffect(() => {
    if (status === "loading") {
      void refresh();
    }
  }, [status, refresh]);

  useEffect(() => {
    if (status === "guest") {
      router.replace("/amvera-control-panel");
    }
  }, [status, router]);

  if (status === "loading" || status === "guest") {
    return (
      <div className="h-48 animate-pulse rounded-2xl bg-cream-100" />
    );
  }

  const isAuthorized =
    user?.role === "admin" &&
    user.email.toLowerCase() === OWNER_EMAIL.toLowerCase();

  if (!isAuthorized) {
    return (
      <p role="alert" className="py-16 text-center text-forest-700">
        You do not have access to this page.
      </p>
    );
  }

  return <>{children}</>;
}
