import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { Section } from "@/components/info/InfoPage";
import { SITE } from "@/config/site";
import { FREE_SHIPPING_MIN } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "About Us | Amvera",
  description:
    "Amvera brings premium dry fruits, nuts and spices to your kitchen, quality checked and delivered across India.",
};

export default function AboutPage() {
  return (
    <InfoPage title="About Amvera">
      <Section title="Who we are">
        <p>
          {SITE.legalName} brings premium dry fruits, nuts and spices to your
          kitchen. From almonds and cashews to saffron and cardamom, we focus on
          quality you can taste and packing that keeps every product fresh.
        </p>
      </Section>

      <Section title="Our promise">
        <ul>
          <li>Carefully selected, quality-checked products</li>
          <li>Freshly packed and delivered across India</li>
          <li>Clear pricing with free shipping on orders above ₹{FREE_SHIPPING_MIN}</li>
          <li>Friendly support whenever you need it</li>
        </ul>
      </Section>

      <Section title="Get in touch">
        <p>
          Have a question about a product or an order? Visit our{" "}
          <Link href="/contact">Contact page</Link> or{" "}
          <Link href="/track-order">track your order</Link>.
        </p>
      </Section>
    </InfoPage>
  );
}