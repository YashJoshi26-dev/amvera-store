import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import InfoPage from "@/components/info/InfoPage";
import { SITE, telHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us | Amvera",
  description: "Questions about an order or a product? Send us a message and we will get back to you.",
};

type Detail = { icon: LucideIcon; label: string; href?: string };

export default function ContactPage() {
  const details: Detail[] = [];
  if (SITE.email) {
    details.push({ icon: Mail, label: SITE.email, href: `mailto:${SITE.email}` });
  }
  if (SITE.phone) {
    details.push({ icon: Phone, label: SITE.phone, href: telHref(SITE.phone) });
  }
  if (SITE.whatsapp) {
    details.push({
      icon: MessageCircle,
      label: "Chat on WhatsApp",
      href: `https://wa.me/${SITE.whatsapp}`,
    });
  }
  if (SITE.address) {
    details.push({ icon: MapPin, label: SITE.address });
  }

  return (
    <InfoPage title="Contact Us">
      {details.length > 0 && (
        <ul className="space-y-3 rounded-2xl border border-gold-500/30 bg-cream-100 p-5 text-sm">
          {details.map(({ icon: Icon, label, href }) => (
            <li key={label} className="flex items-start gap-3">
              <Icon size={18} className="mt-0.5 shrink-0 text-gold-500" aria-hidden />
              {href ? (
                <a
                  href={href}
                  className="break-all text-forest-950 hover:text-gold-500"
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {label}
                </a>
              ) : (
                <span className="text-forest-950">{label}</span>
              )}
            </li>
          ))}
        </ul>
      )}

      <section>
        <h2 className="mb-4 font-display text-xl font-semibold text-forest-950">
          Send us a message
        </h2>
        <ContactForm />
      </section>
    </InfoPage>
  );
}