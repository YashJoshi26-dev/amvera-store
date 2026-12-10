
import type { Metadata } from "next";
import { Cinzel, Poppins } from "next/font/google";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import CategoryNav from "@/components/layout/CategoryNav";
import Footer from "@/components/layout/Footer";
import AuthBootstrap from "@/components/auth/AuthBootstrap";
import JsonLd from "@/components/seo/JsonLd";
import { organizationJsonLd, siteUrl, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Amvera | Premium Nuts & Spices",
  description:
    "Buy premium almonds, cashews, pistachios, saffron and spices online from Amvera. Free shipping above ₹799, PAN India delivery.",
  applicationName: "Amvera",
  openGraph: {
    type: "website",
    siteName: "Amvera",
    title: "Amvera | Premium Nuts & Spices",
    description:
      "Discover premium quality dry fruits, nuts, seeds and spices from AMVERA.",
    locale: "en_IN",
    images: [
      {
        url: "/logo.png",
        alt: "Amvera Nuts and Spices",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amvera | Premium Nuts & Spices",
    description:
      "Premium dry fruits, nuts and spices delivered PAN India.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${cinzel.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />

        <AuthBootstrap />
        <AnnouncementBar />
        <Header />
        <CategoryNav />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
