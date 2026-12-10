import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { Section } from "@/components/info/InfoPage";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions | Amvera",
  description: "The terms that apply when you browse and shop on the Amvera website.",
};

export default function TermsPage() {
  const courts = SITE.jurisdiction
    ? `the courts at ${SITE.jurisdiction}`
    : "the competent courts in India";

  return (
    <InfoPage title="Terms and Conditions" updated={SITE.policiesUpdated}>
      <Section title="Agreement">
        <p>
          By using this website and placing an order, you agree to these terms. The
          website is operated by {SITE.legalName}. If you do not agree, please do
          not use the site.
        </p>
      </Section>

      <Section title="Your account">
        <p>
          Keep your login details confidential. You are responsible for activity
          under your account. Please give accurate information when you register
          or order.
        </p>
      </Section>

      <Section title="Products and pricing">
        <ul>
          <li>Prices are in Indian Rupees and include applicable taxes unless stated otherwise.</li>
          <li>Product images are for illustration. Packaging and appearance may vary slightly.</li>
          <li>We may change prices, offers and availability at any time without notice.</li>
          <li>If a product is listed at a wrong price because of an error, we may cancel the order and inform you.</li>
        </ul>
      </Section>

      <Section title="Orders">
        <p>
          Placing an order is an offer to buy. We confirm it by email or status
          update. We may cancel or limit an order for reasons such as stock
          unavailability, pricing errors, suspected fraud or an unserviceable
          address. In that case, any amount paid will be refunded.
        </p>
      </Section>

      <Section title="Shipping, returns and refunds">
        <p>
          Delivery is governed by our <Link href="/shipping-policy">Shipping Policy</Link>{" "}
          and returns by our <Link href="/refund-policy">Refund Policy</Link>.
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>
          You agree not to misuse the website, attempt to disrupt it, access it
          through automated means without permission, or use it for any unlawful
          purpose.
        </p>
      </Section>

      <Section title="Intellectual property">
        <p>
          The Amvera name, logo, text, images and design are owned by or licensed to
          us. You may not copy or reuse them without written permission.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          To the extent permitted by law, we are not liable for indirect or
          consequential losses arising from the use of this website or our products.
          Our total liability for any order will not exceed the amount you paid for
          that order. Nothing here limits your rights under applicable consumer
          protection law.
        </p>
      </Section>

      <Section title="Governing law">
        <p>
          These terms are governed by the laws of India, and disputes will be
          subject to {courts}.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about these terms? Please <Link href="/contact">contact us</Link>.
        </p>
      </Section>
    </InfoPage>
  );
}