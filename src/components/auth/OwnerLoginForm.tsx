
"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";
import { OWNER_EMAIL } from "@/lib/admin";

export default function OwnerLoginForm() {
  const router = useRouter();

  const status = useAuth((s) => s.status);
  const user = useAuth((s) => s.user);
  const login = useAuth((s) => s.login);
  const refresh = useAuth((s) => s.refresh);

  const [email, setEmail] = useState(OWNER_EMAIL);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (status === "loading") {
      void refresh();
    }
  }, [status, refresh]);

  useEffect(() => {
    if (status === "authed" && user) {
      if (
        user.role === "admin" &&
        user.email.toLowerCase() === OWNER_EMAIL.toLowerCase()
      ) {
        router.replace("/amvera-control-panel/orders");
      }
    }
  }, [status, user, router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (email.trim().toLowerCase() !== OWNER_EMAIL.toLowerCase()) {
        throw new Error("This login is restricted to the authorized owner.");
      }

      await login({
        email: email.trim(),
        password,
      });

      const currentUser = useAuth.getState().user;

      if (
        !currentUser ||
        currentUser.role !== "admin" ||
        currentUser.email.toLowerCase() !== OWNER_EMAIL.toLowerCase()
      ) {
        throw new Error("You are not authorized to access the owner panel.");
      }

      router.replace("/amvera-control-panel/orders");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-md animate-pulse rounded-2xl bg-cream-100 p-8">
        <div className="h-6 w-40 rounded bg-forest-700/10" />
        <div className="mt-6 h-11 rounded bg-forest-700/10" />
        <div className="mt-4 h-11 rounded bg-forest-700/10" />
      </div>
    );
  }

  if (
    status === "authed" &&
    user &&
    (user.role !== "admin" ||
      user.email.toLowerCase() !== OWNER_EMAIL.toLowerCase())
  ) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <h1 className="font-display text-2xl font-semibold text-forest-950">
          Access Restricted
        </h1>
        <p className="mt-3 text-sm text-gray-600">
          This account is not authorized to access the owner panel.
        </p>
        <p className="mt-2 text-xs text-gray-500">{user.email}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-gold-500/30 bg-white p-8 shadow-xl">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
          AMVERA Private Access
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-forest-950">
          Owner Login
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Sign in to access the management dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="owner-email"
            className="mb-2 block text-sm font-medium text-forest-950"
          >
            Owner Email
          </label>
          <input
            id="owner-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="owner-password"
            className="mb-2 block text-sm font-medium text-forest-950"
          >
            Password
          </label>
          <input
            id="owner-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-forest-950 px-4 py-3 font-semibold text-white transition hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Authenticating..." : "Access Owner Dashboard"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-gray-400">
        Authorized access only.
      </p>
    </div>
  );
}
