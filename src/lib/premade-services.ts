/** Services that have their own designed page. Everything else is an "added" service. */
export const PREMADE_SERVICE_SLUGS = [
  "commercial-cleaning",
  "carpet-cleaning",
  "upholstery-cleaning",
  "move-in-move-out-cleaning",
  "residential-deep-cleaning",
  "post-construction-cleaning",
  "car-detailing",
] as const;

export type ServiceLink = { slug: string; title: string };

export function isPremadeServiceSlug(slug: string): boolean {
  return (PREMADE_SERVICE_SLUGS as readonly string[]).includes(slug);
}

/** The services staff added in the CMS, in the order they were given. */
export function pickAddedServices<T extends ServiceLink>(services: T[]): ServiceLink[] {
  return services
    .filter((service) => !isPremadeServiceSlug(service.slug))
    .map(({ slug, title }) => ({ slug, title }));
}
