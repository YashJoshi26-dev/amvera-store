import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SITE, telHref } from "@/config/site";
import ScrollToTop from "./ScrollToTop";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./SocialIcons";

type FooterLink = { href: string; label: string };

const INFORMATION: FooterLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" },
  { href: "/track-order", label: "Track Order" },
];

const HELP: FooterLink[] = [
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/shipping-policy", label: "Shipping Policy" },
];

const SOCIALS = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
] as const;

const HEADING = "font-display text-lg font-semibold text-gold-300";
const LINK = "text-cream-100/90 transition hover:text-gold-300";

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className={HEADING}>{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={LINK}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const socials = SOCIALS.filter((s) => SITE.social[s.key]);
  const hasContact = Boolean(SITE.email || SITE.phone || SITE.whatsapp);
  const legalIds = [
    SITE.fssai && `FSSAI Lic. No. ${SITE.fssai}`,
    SITE.gstin && `GSTIN ${SITE.gstin}`,
  ].filter(Boolean);

  return (
    <footer className="mt-16 border-t border-gold-500/30 bg-forest-950 text-cream-100">
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-gold-500/20 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" aria-label="Amvera home" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Amvera Nuts and Spices"
              width={150}
              height={56}
              className="h-12 w-auto"
            />
          </Link>
          <p className="max-w-md text-base text-cream-100/80 sm:text-right">
            {SITE.tagline}
          </p>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-3">
          <LinkColumn title="Information" links={INFORMATION} />
          <LinkColumn title="Need help" links={HELP} />

          <div>
            <h2 className={HEADING}>Contact Support</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {SITE.email && (
                <li className="flex items-center gap-3">
                  <Mail size={18} className="shrink-0 text-gold-500" aria-hidden />
                  <a href={`mailto:${SITE.email}`} className={`${LINK} break-all`}>
                    {SITE.email}
                  </a>
                </li>
              )}
              {SITE.phone && (
                <li className="flex items-center gap-3">
                  <Phone size={18} className="shrink-0 text-gold-500" aria-hidden />
                  <a href={telHref(SITE.phone)} className={LINK}>
                    {SITE.phone}
                  </a>
                </li>
              )}
              {SITE.whatsapp && (
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="shrink-0 text-gold-500" aria-hidden />
                  <a
                    href={`https://wa.me/${SITE.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              )}
              {!hasContact && (
                <li>
                  <Link href="/contact" className={LINK}>
                    Send us a message
                  </Link>
                </li>
              )}
            </ul>

            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a
                      href={SITE.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 text-cream-100 transition hover:border-gold-300 hover:text-gold-300"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-gold-500/20 px-4 py-4 text-center text-xs text-cream-100/70">
        <p>
          © {new Date().getFullYear()} {SITE.legalName}
        </p>
        {legalIds.length > 0 && <p className="mt-1">{legalIds.join(" · ")}</p>}
      </div>

      <ScrollToTop />
    </footer>
  );
}