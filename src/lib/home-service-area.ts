import { z } from "zod";

/** `site_settings.key` that stores the homepage Service area section copy. */
export const HOME_SERVICE_AREA_KEY = "home_service_area";

export type HomeServiceAreaSettings = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  body: string;
  /** First location chip. Empty string hides it. */
  primaryArea: string;
  /** Note under the location chips. Empty string hides it. */
  zipNote: string;
};

/** The approved copy that was hard-coded before this section became editable. */
export const defaultHomeServiceAreaSettings: HomeServiceAreaSettings = {
  eyebrow: "Service area",
  headingLead: "Serving Denver",
  headingAccent: "and the Metro Area.",
  body: "Crown serves Denver and the surrounding metro area. Please share your ZIP code so the team can confirm whether your location is within the service area.",
  primaryArea: "Denver and the Metro Area, Colorado",
  zipNote: "ZIP code confirmation required",
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

function optionalText(label: string, max: number) {
  return z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`);
}

export const homeServiceAreaSchema = z
  .object({
    eyebrow: text("The small heading", 80),
    headingLead: text("The first line of the heading", 80),
    headingAccent: text("The highlighted line of the heading", 80),
    body: text("The paragraph", 600),
    primaryArea: optionalText("The main service area", 120),
    zipNote: optionalText("The ZIP code note", 120),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseHomeServiceAreaSettings(value: unknown): HomeServiceAreaSettings {
  const parsed = homeServiceAreaSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored homepage service area settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type HomeServiceAreaFormResult =
  | { ok: true; data: HomeServiceAreaSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form fields into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseHomeServiceAreaForm(
  get: (name: string) => string,
): HomeServiceAreaFormResult {
  const parsed = homeServiceAreaSchema.safeParse({
    eyebrow: get("eyebrow"),
    headingLead: get("heading_lead"),
    headingAccent: get("heading_accent"),
    body: get("body"),
    primaryArea: get("primary_area"),
    zipNote: get("zip_note"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ?? "Review the Service area section fields.",
    };
  }
  return { ok: true, data: parsed.data };
}

/**
 * Builds the location chips: the main area first, then the active CMS service
 * areas. Aurora and Denver rows are skipped because the main area already
 * covers them. Duplicates (ignoring case) are removed.
 */
export function buildServiceAreaLabels(
  primaryArea: string,
  activeAreas: { city: string; state: string }[],
): string[] {
  const labels = [
    ...(primaryArea.trim() ? [primaryArea.trim()] : []),
    ...activeAreas
      .filter(({ city }) => !["aurora", "denver"].includes(city.trim().toLowerCase()))
      .map(({ city, state }) => `${city}, ${state}`),
  ];
  return labels.filter(
    (label, index) =>
      labels.findIndex(
        (candidate) => candidate.trim().toLowerCase() === label.trim().toLowerCase(),
      ) === index,
  );
}
