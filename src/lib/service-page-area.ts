import { z } from "zod";

/** `site_settings.key` that stores the text of the service pages' Service area section. */
export const SERVICE_PAGE_AREA_KEY = "service_page_area";

export type ServicePageAreaSettings = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  body: string;
  buttonLabel: string;
};

/** Approved starting copy. The list on the right comes from other CMS sections. */
export const defaultServicePageAreaSettings: ServicePageAreaSettings = {
  eyebrow: "Service area",
  headingLead: "Serving Denver",
  headingAccent: "and the Metro Area.",
  body: "Crown Cleaning Solutions serves Denver and the surrounding metro area. Share your ZIP code with the team to confirm whether your location is within the service area.",
  buttonLabel: "Ask about your location",
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

export const servicePageAreaSchema = z
  .object({
    eyebrow: text("The small heading", 80),
    headingLead: text("The first line of the heading", 80),
    headingAccent: text("The highlighted line of the heading", 80),
    body: text("The paragraph", 600),
    buttonLabel: text("The button label", 40),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseServicePageAreaSettings(value: unknown): ServicePageAreaSettings {
  const parsed = servicePageAreaSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored service page area settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type ServicePageAreaFormResult =
  | { ok: true; data: ServicePageAreaSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form fields into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseServicePageAreaForm(
  get: (name: string) => string,
): ServicePageAreaFormResult {
  const parsed = servicePageAreaSchema.safeParse({
    eyebrow: get("eyebrow"),
    headingLead: get("heading_lead"),
    headingAccent: get("heading_accent"),
    body: get("body"),
    buttonLabel: get("button_label"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ?? "Review the Service area fields.",
    };
  }
  return { ok: true, data: parsed.data };
}

export type ServiceAreaListItem = { label: string; mapUrl: string | null };

/**
 * The list on the right: the main area first (from the homepage Service area
 * section), then the active CMS service areas. Aurora and Denver rows are
 * skipped because the main area already covers them. Duplicates (ignoring
 * case) are removed.
 */
export function buildServiceAreaItems(
  primaryArea: string,
  activeAreas: { city: string; state: string; map_url: string | null }[],
): ServiceAreaListItem[] {
  const items: ServiceAreaListItem[] = [
    ...(primaryArea.trim() ? [{ label: primaryArea.trim(), mapUrl: null }] : []),
    ...activeAreas
      .filter(({ city }) => !["aurora", "denver"].includes(city.trim().toLowerCase()))
      .map(({ city, state, map_url }) => ({
        label: `${city.trim()}, ${state.trim()}`,
        mapUrl: map_url,
      })),
  ];
  return items.filter(
    (item, index) =>
      items.findIndex(
        (candidate) => candidate.label.toLowerCase() === item.label.toLowerCase(),
      ) === index,
  );
}
