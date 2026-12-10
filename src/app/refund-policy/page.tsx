import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { Section } from "@/components/info/InfoPage";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy | Amvera",
  description: "Our policy on cancellations, damaged or wrong items, replacements and refunds.",
};

export default function RefundPolicyPage() {
  return (
    <InfoPage title="Refund Policy" updated={SITE.policiesUpdated}>
      <Section title="Overview">
        <p>
          Our products are food items, so for safety and hygiene we cannot accept
          returns of opened or used products, or returns for change of mind. We
          stand behind every order, and if something is wrong with what you
          received, we will make it right.
        </p>
      </Section>

      <Section title="When you can claim a replacement or refund">
        <ul>
          <li>The product arrived damaged, leaked or with tampered packaging</li>
          <li>You received the wrong product or a wrong quantity</li>
          <li>The product was expired or spoilt on delivery</li>
        </ul>
      </Section>

      <Section title="How to raise a claim">
        <ul>
          <li>
            Contact us within {SITE.returnWindowHours} hours of delivery through the{" "}
            <Link href="/contact">Contact page</Link>.
          </li>
          <li>Share your Order ID and clear photos of the product and the packaging. An unboxing video helps.</li>
          <li>Keep the product and packaging until the claim is resolved.</li>
        </ul>
        <p>
          Claims made after {SITE.returnWindowHours} hours may not be accepted.
        </p>
      </Section>

      <Section title="Resolution">
        <p>
          After verification, we will send a replacement or issue a refund, whichever
          suits the situation best. We will confirm the outcome by email or phone.
        </p>
      </Section>

      <Section title="How refunds are paid">
        <ul>
          <li>Cash on Delivery orders: refunded by bank transfer or UPI. We will ask for the details.</li>
          <li>Prepaid orders (when available): refunded to the original payment method, usually within 5 to 7 business days of approval.</li>
        </ul>
      </Section>

      <Section title="Cancellations">
        <p>
          You can cancel an order before it is shipped. Please{" "}
          <Link href="/contact">contact us</Link> with your Order ID as soon as
          possible. Once an order has been shipped, it cannot be cancelled.
        </p>
      </Section>
    </InfoPage>
  );
}