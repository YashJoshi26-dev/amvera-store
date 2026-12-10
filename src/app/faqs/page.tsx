import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import InfoPage from "@/components/info/InfoPage";
import { FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQs | Amvera",
  description:
    "Answers about delivery, shipping charges, payments, order tracking and returns at Amvera.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqsPage() {
  return (
    <InfoPage title="Frequently Asked Questions">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="space-y-3">
        {FAQS.map((f) => (
          <details
            key={f.q}
            className="group rounded-xl border border-gold-500/30 bg-white p-4 open:bg-cream-100"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-forest-950 [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown
                size={18}
                className="shrink-0 transition group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-forest-950/85">{f.a}</p>
          </details>
        ))}
      </div>
    </InfoPage>
  );
}