"use client";

import { ChangeEvent, FormEvent, ReactNode, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";

const INPUT =
  "w-full rounded-lg border border-gold-500/50 bg-white px-3 py-2.5 text-sm text-forest-950 outline-none focus:border-gold-500";

type Form = { name: string; email: string; phone: string; password: string };

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-forest-950">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const login = useAuth((s) => s.login);
  const register = useAuth((s) => s.register);
  const isRegister = mode === "register";

  const [form, setForm] = useState<Form>({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onChange =
    (key: keyof Form, digitsOnly = false) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      const value = digitsOnly ? e.target.value.replace(/\D/g, "") : e.target.value;
      setForm((f) => ({ ...f, [key]: value }));
    };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);

    try {
      if (isRegister) {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      router.replace("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-gold-500/30 bg-white p-6"
    >
      <h1 className="font-display text-2xl font-semibold text-forest-950">
        {isRegister ? "Create your account" : "Welcome back"}
      </h1>

      {isRegister && (
        <>
          <Field id="name" label="Full name">
            <input id="name" autoComplete="name" required value={form.name} onChange={onChange("name")} className={INPUT} />
          </Field>
          <Field id="phone" label="Mobile number">
            <input id="phone" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" required value={form.phone} onChange={onChange("phone", true)} className={INPUT} />
          </Field>
        </>
      )}

      <Field id="email" label="Email">
        <input id="email" type="email" autoComplete="email" required value={form.email} onChange={onChange("email")} className={INPUT} />
      </Field>

      <Field id="password" label="Password">
        <input
          id="password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          minLength={isRegister ? 8 : undefined}
          required
          value={form.password}
          onChange={onChange("password")}
          className={INPUT}
        />
      </Field>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl border-2 border-gold-500 bg-gold-gradient py-3 font-display font-semibold text-forest-950 shadow-[3px_3px_0_0_rgba(0,0,0,0.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Please wait..." : isRegister ? "Create Account" : "Login"}
      </button>

      <p className="text-center text-sm text-forest-700">
        {isRegister ? "Already have an account?" : "New to Amvera?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold text-gold-500 underline"
        >
          {isRegister ? "Login" : "Create account"}
        </Link>
      </p>
    </form>
  );
}