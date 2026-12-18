import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
