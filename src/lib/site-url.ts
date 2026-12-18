/**
 * The public address of the website, with no trailing slash.
 *
 * Set NEXT_PUBLIC_SITE_URL (for example https://www.example.com) in Vercel
 * once the domain is connected. Until then the Vercel production address is
 * used, and localhost when running locally.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}
