import type { MetadataRoute } from "next";
import { getPublishedServices } from "@/lib/services";
import { getSiteUrl } from "@/lib/site-url";

const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.7 },
  { path: "/light-and-deep-cleaning", priority: 0.7 },
  { path: "/customer-feedback", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
  { path: "/privacy-policy", priority: 0.2 },
  { path: "/terms-of-service", priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  let services: { slug: string }[] = [];
  try {
    services = await getPublishedServices();
  } catch {
    // If the database is unreachable, still list the fixed pages.
    services = [];
  }

  return [
    ...STATIC_PAGES.map((page) => ({
      url: `${siteUrl}${page.path === "/" ? "" : page.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...services.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
