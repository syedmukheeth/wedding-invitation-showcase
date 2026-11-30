import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { brand, siteUrl } from "@/config/brand";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken", display: "swap" });

const title = `Digital Wedding Invitation Websites in India | ${brand.name}`;
const description =
  "Cinematic wedding invitation websites for Hindu, Muslim, Christian and Telugu weddings. Personal guest links. Delivered in 48 hours, from ₹4,999.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title, description, type: "website", siteName: brand.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#11100e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${hanken.variable}`}>
      <body>
        <a href="#designs" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-on-gold">
          Skip to the designs
        </a>
        {children}
      </body>
    </html>
  );
}
