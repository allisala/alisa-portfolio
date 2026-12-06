import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Inter } from "next/font/google";
import { EnterWipe } from "@/components/chrome/EnterWipe";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { site } from "@/data/site";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const description =
  "Independent portfolio of Alisa Lamina. Selected work across design, artificial intelligence, and innovation.";
const card = {
  url: "/about/student-card.png",
  width: 819,
  height: 548,
  alt: "Student card for Alisa Lamina, Management and AI at LUISS University.",
};

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const proto = headerList.get("x-forwarded-proto") ?? "https";
  return {
    metadataBase: new URL(host ? `${proto}://${host}` : site.url),
    title: {
      default: "Alisa Lamina — Ideas into reality",
      template: "%s — Alisa Lamina",
    },
    description,
    openGraph: {
      title: "Alisa Lamina — Ideas into reality",
      description: "Exploring what happens when creativity, technology, and business meet.",
      type: "website",
      locale: "en_GB",
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      images: [card],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#f3f3f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <SiteNav />
        <EnterWipe />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
