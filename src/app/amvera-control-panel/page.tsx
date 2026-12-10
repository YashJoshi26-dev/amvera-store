
import type { Metadata } from "next";
import OwnerLoginForm from "@/components/auth/OwnerLoginForm";

export const metadata: Metadata = {
  title: "Owner Login | AMVERA",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OwnerLoginPage() {
  return (
    <main className="min-h-[75vh] bg-cream-50 px-4 py-16">
      <OwnerLoginForm />
    </main>
  );
}
