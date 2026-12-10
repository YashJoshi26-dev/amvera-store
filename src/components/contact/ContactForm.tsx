"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";

type Form = {
  name: string;
  email: string;
  phone: string;
  message: string;
  website: string; // honeypot
};

const INITIAL: Form = { name: "", email: "", phone: "", message: "", website: "" };

const INPUT =
  "w-full rounded-lg border border-gold-500/50 bg-white px-3 py-2.5 text-sm text-forest-950 outline-none focus:border-gold-500";

export default function ContactForm() {
  const [form, setForm] = useState<Form>(INITIAL);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const onChange =
    (key: keyof Form, digitsOnly = false) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = digitsOnly ? e.target.value.replace(/\D/g, "") : e.target.value;
      setForm((f) => ({ ...f, [key]: value }));
    };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, phone: form.phone || undefined }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setError(data?.error ?? "Could not send your message. Please try again.");
        setStatus("idle");
        return;
      }
      setForm(INITIAL);
      setStatus("sent");
    } catch {
      setError("Network error. Please try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-gold-500/30 bg-white p-8 text-center">
        <CheckCircle2 size={48} className="mx-auto text-leaf-500" aria-hidden />
        <p className="mt-3 font-display text-xl text-forest-950">Message sent</p>
        <p className="mt-1 text-sm text-forest-700">
          Thank you for reaching out. We will get back to you soon.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-gold-500 underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-4 rounded-2xl border border-gold-500/30 bg-white p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1 block text-sm font-medium text-forest-950">
            Name
          </label>
          <input id="c-name" required autoComplete="name" value={form.name} onChange={onChange("name")} className={INPUT} />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1 block text-sm font-medium text-forest-950">
            Email
          </label>
          <input id="c-email" type="email" required autoComplete="email" value={form.email} onChange={onChange("email")} className={INPUT} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-phone" className="mb-1 block text-sm font-medium text-forest-950">
            Mobile number (optional)
          </label>
          <input id="c-phone" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" value={form.phone} onChange={onChange("phone", true)} className={INPUT} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className="mb-1 block text-sm font-medium text-forest-950">
            Message
          </label>
          <textarea id="c-message" required rows={5} minLength={10} maxLength={2000} value={form.message} onChange={onChange("message")} className={INPUT} />
        </div>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange("website")} />
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-xl border-2 border-gold-500 bg-gold-gradient px-8 py-2.5 font-display font-semibold text-forest-950 shadow-[3px_3px_0_0_rgba(0,0,0,0.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}