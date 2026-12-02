import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crown Cleaning Solutions | Aurora and Denver, Colorado",
  description:
    "Explore seven cleaning services in Aurora and Denver, Colorado.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
