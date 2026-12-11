import { z } from "zod";
import type { HomeCleaningOptionsSettings } from "@/lib/home-cleaning-options";

/**
 * `site_settings.key` for the Standard & Deep section on the Residential
 * Deep Cleaning page. It has the same fields as the homepage section but its
 * own text, which talks about home cleaning only.
 */
export const RESIDENTIAL_CLEANING_OPTIONS_KEY = "residential_cleaning_options";

export const defaultResidentialCleaningOptionsSettings: HomeCleaningOptionsSettings = {
  eyebrow: "Standard & Deep Cleaning",
  headingLead: "Choose the clean",
  headingAccent: "that fits your home.",
  intro:
    "Standard and Deep options are available for residential cleaning. Share your request and the team will confirm the scope and availability with you.",
  standard: {
    label: "Standard Cleaning",
    title: "A practical starting point",
    body: "Recommended for recurring home cleanings and everyday upkeep.",
    note: "Customizable to your needs",
  },
  deep: {
    label: "Deep Cleaning",
    title: "A more detailed clean",
    body: "Recommended when you want a more thorough clean, for example before or after a move.",
    note: "Adds detail beyond Standard",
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

// Same fields and limits as the homepage section (kept here so this file
// stands alone, like the other settings files).
export const residentialCleaningOptionsSchema = z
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
export function parseResidentialCleaningOptionsSettings(
  value: unknown,
): HomeCleaningOptionsSettings {
  const parsed = residentialCleaningOptionsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored Residential Standard and Deep settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type ResidentialCleaningOptionsFormResult =
  | { ok: true; data: HomeCleaningOptionsSettings }
  | { ok: false; message: string };

/** Turns the CMS form fields into validated settings. */
export function parseResidentialCleaningOptionsForm(
  get: (name: string) => string,
): ResidentialCleaningOptionsFormResult {
  const parsed = residentialCleaningOptionsSchema.safeParse({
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
        "Review the Residential Standard & Deep section fields.",
    };
  }
  return { ok: true, data: parsed.data };
}
