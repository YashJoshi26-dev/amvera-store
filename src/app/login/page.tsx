import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Login | Amvera" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <AuthForm mode="login" />
    </div>
  );
}