import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { Section } from "@/components/info/InfoPage";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Amvera",
  description: "How Amvera collects, uses and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPage title="Privacy Policy" updated={SITE.policiesUpdated}>
      <Section title="About this policy">
        <p>
          {SITE.legalName} (&quot;Amvera&quot;, &quot;we&quot;) respects your
          privacy. This policy explains what information we collect when you use
          our website, how we use it and the choices you have. We handle personal
          data in line with applicable Indian law, including the Digital Personal
          Data Protection Act, 2023.
        </p>
      </Section>

      <Section title="Information we collect">
        <ul>
          <li>Details you give us: name, email, mobile number, delivery address and your messages to us.</li>
          <li>Account details if you register: your name, email, mobile number and a securely hashed password.</li>
          <li>Order details: products, amounts, payment method and order status.</li>
          <li>Basic technical data needed to keep the site secure and working.</li>
        </ul>
      </Section>

      <Section title="How we use your information">
        <ul>
          <li>To process, deliver and support your orders</li>
          <li>To send order confirmations and important updates</li>
          <li>To reply to your enquiries</li>
          <li>To prevent fraud and keep our website secure</li>
        </ul>
      </Section>

      <Section title="Cookies and local storage">
        <p>
          We use a secure login cookie to keep you signed in, and your browser
          storage to remember your cart and delivery pincode. These are essential
          for the site to work. You can clear them anytime from your browser
          settings, but your cart and login will then reset.
        </p>
      </Section>

      <Section title="Who we share data with">
        <p>
          We do not sell your personal data. We share only what is needed with
          service providers who help us run the store, such as courier partners for
          delivery, email services for order updates and payment providers when
          online payments are enabled. They may use the data only for these
          purposes.
        </p>
      </Section>

      <Section title="Security and retention">
        <p>
          We use reasonable safeguards to protect your data. We keep order records
          for as long as needed for service, accounting and legal requirements.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          You can ask us to access, correct or delete your personal information, or
          to close your account, by writing to us through the{" "}
          <Link href="/contact">Contact page</Link>. We may need to keep some data
          where the law requires it.
        </p>
      </Section>

      <Section title="Children">
        <p>Our website is meant for adults. We do not knowingly collect data from children.</p>
      </Section>

      <Section title="Changes to this policy">
        <p>
          We may update this policy from time to time. The latest version will
          always be on this page with its update date.
        </p>
      </Section>
    </InfoPage>
  );
}