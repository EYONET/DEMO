import { cache } from "react";
import { pickAddedServices } from "@/lib/premade-services";
import type { ServiceLink } from "@/lib/premade-services";
import { getPublishedServices } from "@/lib/services";

/**
 * Published services added in the CMS (not one of the seven premade pages).
 * Used by the header menu and the footer. Cached for the length of one request,
 * so the header and the footer share a single database query.
 */
export const getAddedServiceLinks = cache(async (): Promise<ServiceLink[]> => {
  const services = await getPublishedServices();
  return pickAddedServices(services);
});
