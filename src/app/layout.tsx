import type { Metadata } from "next";
import { DM_Sans, Inter, Manrope, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

// Fonts are downloaded at build time and served from this site, so pages no
// longer wait on Google Fonts. The public site uses Playfair Display and
// Inter; Manrope and DM Sans are used by the admin area, so they are not
// preloaded on public pages.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
  variable: "--font-playfair",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: false,
  variable: "--font-manrope",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Cleaning Services in Denver, CO | Crown Cleaning Solutions",
  description:
    "Commercial and residential cleaning, carpet and upholstery cleaning, move-in / move-out, post-construction cleaning and car detailing in Denver and the metro area.",
  // Each page's canonical address is the page itself (pages can override this).
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Crown Cleaning Solutions",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${manrope.variable} ${dmSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
