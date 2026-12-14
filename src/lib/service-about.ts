import { z } from "zod";

/** The six service pages that get an editable "About this service" section. */
export const SERVICE_ABOUT_OPTIONS = [
  { slug: "residential-deep-cleaning", label: "Residential Deep Cleaning" },
  { slug: "car-detailing", label: "Car Detailing" },
  { slug: "carpet-cleaning", label: "Carpet Cleaning" },
  { slug: "upholstery-cleaning", label: "Upholstery Cleaning" },
  { slug: "post-construction-cleaning", label: "Post-Construction Cleaning" },
  { slug: "commercial-cleaning", label: "Commercial Cleaning" },
] as const;

export type ServiceAboutSlug = (typeof SERVICE_ABOUT_OPTIONS)[number]["slug"];

export function isServiceAboutSlug(value: string): value is ServiceAboutSlug {
  return SERVICE_ABOUT_OPTIONS.some((option) => option.slug === value);
}

/** `site_settings.key` that stores the "About this service" text of one service. */
export function serviceAboutKey(slug: ServiceAboutSlug): string {
  return `service_about_${slug}`;
}

export type ServiceAboutSettings = {
  eyebrow: string;
  headingLead: string;
  /** Highlighted second line. Empty hides it. */
  headingAccent: string;
  /** Plain text. Paragraphs are separated by a blank line. */
  body: string;
  buttonLabel: string;
};

const BUTTON = "Share your request";
const EYEBROW = "About this service";

function paragraphs(...items: string[]): string {
  return items.join("\n\n");
}

const FOLLOW_UP =
  "A team member will follow up to clarify the requested scope and availability. Submitting a request does not reserve a date or confirm an appointment.";

/** Starter copy. Staff can change all of it in the CMS. */
export const defaultServiceAboutSettings: Record<ServiceAboutSlug, ServiceAboutSettings> = {
  "residential-deep-cleaning": {
    eyebrow: EYEBROW,
    headingLead: "A cleaner home,",
    headingAccent: "planned together.",
    body: paragraphs(
      "Crown Cleaning Solutions offers residential deep cleaning requests in Denver and the surrounding metro area. Share the size of your home, the rooms you would like to discuss, and any areas that matter most to you.",
      FOLLOW_UP,
    ),
    buttonLabel: BUTTON,
  },
  "car-detailing": {
    eyebrow: EYEBROW,
    headingLead: "Care for your vehicle,",
    headingAccent: "discussed together.",
    body: paragraphs(
      "Crown Cleaning Solutions offers car detailing requests in Denver and the surrounding metro area. Share the vehicle type, the level of detailing you would like to discuss, and any areas of concern.",
      FOLLOW_UP,
    ),
    buttonLabel: BUTTON,
  },
  "carpet-cleaning": {
    eyebrow: EYEBROW,
    headingLead: "Carpet care,",
    headingAccent: "planned together.",
    body: paragraphs(
      "Crown Cleaning Solutions offers carpet cleaning requests in Denver and the surrounding metro area. Share the rooms, stairs and carpeted areas you would like to discuss.",
      FOLLOW_UP,
    ),
    buttonLabel: BUTTON,
  },
  "upholstery-cleaning": {
    eyebrow: EYEBROW,
    headingLead: "Upholstery care,",
    headingAccent: "planned together.",
    body: paragraphs(
      "Crown Cleaning Solutions offers upholstery cleaning requests in Denver and the surrounding metro area. Share the type and number of items you would like to discuss and any particular concerns.",
      FOLLOW_UP,
    ),
    buttonLabel: BUTTON,
  },
  "post-construction-cleaning": {
    eyebrow: EYEBROW,
    headingLead: "A finished project,",
    headingAccent: "cleaned together.",
    body: paragraphs(
      "Crown Cleaning Solutions offers post-construction cleaning requests in Denver and the surrounding metro area. Share the property type, the size of the project and the areas you would like to discuss.",
      FOLLOW_UP,
    ),
    buttonLabel: BUTTON,
  },
  "commercial-cleaning": {
    eyebrow: EYEBROW,
    headingLead: "A cleaner workplace,",
    headingAccent: "planned together.",
    body: paragraphs(
      "Crown Cleaning Solutions offers commercial cleaning requests in Denver and the surrounding metro area. Share the type of facility, its size and the areas you would like to discuss.",
      FOLLOW_UP,
    ),
    buttonLabel: BUTTON,
  },
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

const settingsSchema = z
  .object({
    eyebrow: text("The small heading", 80),
    headingLead: text("The heading (first line)", 80),
    headingAccent: z
      .string()
      .trim()
      .max(80, "The highlighted heading line must be 80 characters or fewer."),
    body: text("The text", 1500),
    buttonLabel: text("The button label", 40),
  })
  .strict();

/** Validates stored settings. Throws if they are invalid. */
export function parseServiceAboutSettings(value: unknown): ServiceAboutSettings {
  const parsed = settingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored service about settings are invalid.", { cause: parsed.error });
  }
  return parsed.data;
}

/** Paragraphs are separated by a blank line; empty ones are ignored. */
export function splitAboutParagraphs(value: string): string[] {
  return value
    .split(/\r?\n\s*\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export type ServiceAboutFormResult =
  | { ok: true; slug: ServiceAboutSlug; data: ServiceAboutSettings }
  | { ok: false; message: string };

/** Turns the CMS form into validated settings. `get` returns "" for a missing field. */
export function parseServiceAboutForm(get: (name: string) => string): ServiceAboutFormResult {
  const slug = get("slug");
  if (!isServiceAboutSlug(slug)) {
    return { ok: false, message: "Choose a valid service page." };
  }
  const parsed = settingsSchema.safeParse({
    eyebrow: get("eyebrow"),
    headingLead: get("heading_lead"),
    headingAccent: get("heading_accent"),
    body: get("body"),
    buttonLabel: get("button_label"),
  });
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Review the text." };
  }
  return { ok: true, slug, data: parsed.data };
}
