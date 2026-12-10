import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { Section } from "@/components/info/InfoPage";
import { SITE } from "@/config/site";
import { FREE_SHIPPING_MIN, SHIPPING_FEE } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Shipping Policy | Amvera",
  description: "Delivery areas, shipping charges and delivery timelines for Amvera orders.",
};

export default function ShippingPolicyPage() {
  return (
    <InfoPage title="Shipping Policy" updated={SITE.policiesUpdated}>
      <Section title="Delivery area">
        <p>
          We deliver across India through trusted courier partners. If we are unable
          to deliver to your pincode, we will contact you and help you cancel or
          change the order.
        </p>
      </Section>

      <Section title="Processing and delivery time">
        <ul>
          <li>Orders are dispatched within {SITE.dispatchDays} business days of being placed.</li>
          <li>Delivery usually takes {SITE.deliveryDays} days after dispatch, depending on your location.</li>
          <li>Delays can happen due to weather, public holidays or courier issues. We will keep you informed where possible.</li>
        </ul>
      </Section>

      <Section title="Shipping charges">
        <ul>
          <li>Free shipping on orders of ₹{FREE_SHIPPING_MIN} and above.</li>
          <li>A flat shipping fee of ₹{SHIPPING_FEE} applies to orders below ₹{FREE_SHIPPING_MIN}.</li>
          <li>Shipping charges are shown in your order summary before you place the order.</li>
        </ul>
      </Section>

      <Section title="Payment">
        <p>
          Cash on Delivery is currently available. Please keep the exact amount ready
          when the order arrives. Online payment options will be added soon.
        </p>
      </Section>

      <Section title="Tracking your order">
        <p>
          You can follow your order status anytime on the{" "}
          <Link href="/track-order">Track Order</Link> page using your Order ID and
          mobile number.
        </p>
      </Section>

      <Section title="Incorrect address or failed delivery">
        <p>
          Please make sure your address, pincode and mobile number are correct. If a
          delivery fails because of a wrong address or because you are unreachable,
          the courier may return the order, and re-shipping may involve extra
          charges.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          For anything about shipping, please <Link href="/contact">contact us</Link>.
        </p>
      </Section>
    </InfoPage>
  );
}