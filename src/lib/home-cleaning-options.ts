import { z } from "zod";

/** `site_settings.key` that stores the homepage Standard & Deep section. */
export const HOME_CLEANING_OPTIONS_KEY = "home_cleaning_options";

/** Where the section's button points. Not CMS-editable. */
export const HOME_CLEANING_OPTIONS_HREF = "/light-and-deep-cleaning";

export type HomeCleaningOptionCard = {
  label: string;
  title: string;
  body: string;
  note: string;
};

export type HomeCleaningOptionsSettings = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  intro: string;
  standard: HomeCleaningOptionCard;
  deep: HomeCleaningOptionCard;
  buttonLabel: string;
};

/** The approved copy that was hard-coded before this section became editable. */
export const defaultHomeCleaningOptionsSettings: HomeCleaningOptionsSettings = {
  eyebrow: "Standard & Deep Cleaning",
  headingLead: "Choose the clean",
  headingAccent: "that fits your routine.",
  intro:
    "Standard and Deep options are available for residential cleaning and car detailing. The task scope differs by service; the checklist is for home cleaning.",
  standard: {
    label: "Standard Cleaning",
    title: "A practical starting point",
    body: "Recommended for recurring residential cleanings; ask the team about vehicle-care scope.",
    note: "Customizable to your needs",
  },
  deep: {
    label: "Deep Cleaning",
    title: "A more detailed clean",
    body: "Recommended for residential move-out services or when you want a more thorough clean.",
    note: "For homes, adds detail beyond Standard; car scope is confirmed separately.",
  },
  buttonLabel: "View details",
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

function cardSchema(name: string) {
  return z
    .object({
      label: text(`The ${name} card label`, 60),
      title: text(`The ${name} card title`, 120),
      body: text(`The ${name} card text`, 400),
      note: text(`The ${name} card note`, 200),
    })
    .strict();
}

export const homeCleaningOptionsSchema = z
  .object({
    eyebrow: text("The small heading", 80),
    headingLead: text("The first line of the heading", 80),
    headingAccent: text("The highlighted line of the heading", 80),
    intro: text("The introduction", 500),
    standard: cardSchema("Standard"),
    deep: cardSchema("Deep"),
    buttonLabel: text("The button label", 40),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseHomeCleaningOptionsSettings(
  value: unknown,
): HomeCleaningOptionsSettings {
  const parsed = homeCleaningOptionsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored homepage cleaning options settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type HomeCleaningOptionsFormResult =
  | { ok: true; data: HomeCleaningOptionsSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form fields into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseHomeCleaningOptionsForm(
  get: (name: string) => string,
): HomeCleaningOptionsFormResult {
  const parsed = homeCleaningOptionsSchema.safeParse({
    eyebrow: get("eyebrow"),
    headingLead: get("heading_lead"),
    headingAccent: get("heading_accent"),
    intro: get("intro"),
    standard: {
      label: get("standard_label"),
      title: get("standard_title"),
      body: get("standard_body"),
      note: get("standard_note"),
    },
    deep: {
      label: get("deep_label"),
      title: get("deep_title"),
      body: get("deep_body"),
      note: get("deep_note"),
    },
    buttonLabel: get("button_label"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        "Review the Standard & Deep section fields.",
    };
  }
  return { ok: true, data: parsed.data };
}
