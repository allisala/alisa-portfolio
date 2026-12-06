import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Alisa Lamina — Ideas into reality",
    template: "%s — Alisa Lamina",
  },
  description:
    "Independent portfolio of Alisa Lamina. Selected work across design, artificial intelligence, and innovation.",
  openGraph: {
    title: "Alisa Lamina — Ideas into reality",
    description: "Exploring what happens when creativity, technology, and business meet.",
    type: "website",
    locale: "en_GB",
  },
  robots: { index: true, follow: true },
};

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
