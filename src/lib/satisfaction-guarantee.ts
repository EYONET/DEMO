import { z } from "zod";

/** `site_settings.key` that stores the shared 100% satisfaction guarantee. */
export const SATISFACTION_GUARANTEE_KEY = "satisfaction_guarantee";

export type SatisfactionGuaranteeSettings = {
  /** Short text inside the round seal. */
  markText: string;
  eyebrow: string;
  heading: string;
  body: string;
};

/** Approved starting copy, shown on the homepage and on every service page. */
export const defaultSatisfactionGuaranteeSettings: SatisfactionGuaranteeSettings = {
  markText: "100%",
  eyebrow: "Crown’s satisfaction guarantee",
  heading: "Your satisfaction matters.",
  body: "If you are unhappy with any part of your cleaning, contact Crown within 48 hours of your service. The team will return to touch up the areas you are dissatisfied with.",
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

export const satisfactionGuaranteeSchema = z
  .object({
    markText: text("The seal text", 6),
    eyebrow: text("The small heading", 80),
    heading: text("The heading", 120),
    body: text("The text", 500),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseSatisfactionGuaranteeSettings(
  value: unknown,
): SatisfactionGuaranteeSettings {
  const parsed = satisfactionGuaranteeSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored satisfaction guarantee settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type SatisfactionGuaranteeFormResult =
  | { ok: true; data: SatisfactionGuaranteeSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form fields into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseSatisfactionGuaranteeForm(
  get: (name: string) => string,
): SatisfactionGuaranteeFormResult {
  const parsed = satisfactionGuaranteeSchema.safeParse({
    markText: get("mark_text"),
    eyebrow: get("eyebrow"),
    heading: get("heading"),
    body: get("body"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ?? "Review the guarantee fields.",
    };
  }
  return { ok: true, data: parsed.data };
}
