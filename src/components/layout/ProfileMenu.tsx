"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut, Package, UserRound } from "lucide-react";
import { useAuth } from "@/store/auth";

const AVATAR =
  "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf-500 text-white";

export default function ProfileMenu() {
  const router = useRouter();
  const status = useAuth((s) => s.status);
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (status === "loading") {
    return (
      <div className="h-8 w-8 animate-pulse rounded-full bg-forest-900 lg:w-24" aria-hidden />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="flex items-center gap-2 font-display text-sm font-semibold text-cream-100 hover:text-gold-300"
      >
        <span className={AVATAR}>
          <UserRound size={18} />
        </span>
        <span className="hidden lg:inline">Login</span>
      </Link>
    );
  }

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    router.push("/");
    router.refresh();
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 font-display text-sm font-semibold text-black-100 hover:text-gold-300"
      >
        <span className={AVATAR}>
          <UserRound size={18} />
        </span>
        <span className="hidden max-w-[110px] truncate lg:inline">
          {user.name.split(" ")[0]}
        </span>
        <ChevronDown size={14} className="hidden lg:block" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-3 w-56 rounded-xl border border-gold-500/40 bg-forest-900 p-2 shadow-xl"
        >
          <p className="truncate px-3 py-2 text-xs text-cream-100/70">{user.email}</p>
                    {user.role === "admin" && (
            <Link
              role="menuitem"
              href="/admin/orders"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-cream-50 hover:bg-forest-700"
            >
              <LayoutDashboard size={16} /> Admin Panel
            </Link>
          )}
          <Link
            role="menuitem"
            href="/account/orders"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-cream-50 hover:bg-forest-700"
          >
            <Package size={16} /> My Orders
          </Link>
          <button
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-cream-50 hover:bg-forest-700"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}