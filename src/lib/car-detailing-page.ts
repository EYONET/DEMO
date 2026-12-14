import { z } from "zod";

/** `site_settings.key` that stores the top-of-page text of the Car Detailing page. */
export const CAR_DETAILING_PAGE_KEY = "car_detailing_page";

export type CarDetailingPageSettings = {
  hero: {
    eyebrow: string;
    headingLead: string;
    /** Second heading line. Empty hides it. */
    headingAccent: string;
    /** Small line under the heading. Empty hides it. */
    headingSmall: string;
    intro: string;
    buttonLabel: string;
  };
};

/** The approved copy that was hard-coded on the page before it became editable. */
export const defaultCarDetailingPageSettings: CarDetailingPageSettings = {
  hero: {
    eyebrow: "Car detailing",
    headingLead: "Standard or Deep",
    headingAccent: "Car Detailing",
    headingSmall: "Denver & Metro Area",
    intro:
      "Choose the level you would like to discuss, then share a few details about your vehicle. Crown will follow up to confirm requested work and availability.",
    buttonLabel: "Explore the options",
  },
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

function optionalText(label: string, max: number) {
  return z.string().trim().max(max, `${label} must be ${max} characters or fewer.`);
}

const settingsSchema = z
  .object({
    hero: z
      .object({
        eyebrow: text("The small heading", 80),
        headingLead: text("The heading (first line)", 80),
        headingAccent: optionalText("The heading (second line)", 80),
        headingSmall: optionalText("The line under the heading", 80),
        intro: text("The introduction", 500),
        buttonLabel: text("The button label", 40),
      })
      .strict(),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseCarDetailingPageSettings(value: unknown): CarDetailingPageSettings {
  const parsed = settingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored Car Detailing page settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type CarDetailingPageFormResult =
  | { ok: true; data: CarDetailingPageSettings }
  | { ok: false; message: string };

/** Turns the CMS form into validated settings. `get` returns "" for a missing field. */
export function parseCarDetailingPageForm(
  get: (name: string) => string,
): CarDetailingPageFormResult {
  const parsed = settingsSchema.safeParse({
    hero: {
      eyebrow: get("hero_eyebrow"),
      headingLead: get("hero_heading_lead"),
      headingAccent: get("hero_heading_accent"),
      headingSmall: get("hero_heading_small"),
      intro: get("hero_intro"),
      buttonLabel: get("hero_button_label"),
    },
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Review the page text.",
    };
  }
  return { ok: true, data: parsed.data };
}
