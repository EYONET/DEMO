import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crown Cleaning Solutions | Denver and the Metro Area",
  description:
    "Explore seven cleaning services in Denver and the surrounding metro area. ZIP-code confirmation required.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
