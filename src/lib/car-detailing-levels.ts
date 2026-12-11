import { z } from "zod";

/** `site_settings.key` that stores the Car Detailing page "two levels" section. */
export const CAR_DETAILING_LEVELS_KEY = "car_detailing_levels";

export type CarDetailingLevelCard = {
  /** Small label after the number, e.g. "01 / Car detailing option". */
  label: string;
  title: string;
  heading: string;
  body: string;
};

export type CarDetailingLevelsSettings = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  intro: string;
  standard: CarDetailingLevelCard;
  deep: CarDetailingLevelCard;
  /** Line under the cards. Empty hides it. */
  note: string;
};

/** The approved copy that was hard-coded on the page before it became editable. */
export const defaultCarDetailingLevelsSettings: CarDetailingLevelsSettings = {
  eyebrow: "Two levels to discuss",
  headingLead: "Start with the level",
  headingAccent: "that suits your request.",
  intro:
    "Standard and Deep are options for both residential cleaning and car detailing. The home-cleaning checklist does not describe vehicle tasks; Crown confirms car-detailing scope with you.",
  standard: {
    label: "Car detailing option",
    title: "Standard Car Detailing",
    heading: "A starting point for vehicle care",
    body: "Share the type of vehicle and the areas you would like to discuss. Crown will follow up to confirm the requested tasks and scope.",
  },
  deep: {
    label: "Car detailing option",
    title: "Deep Car Detailing",
    heading: "A request for more detailed care",
    body: "Tell the team about the vehicle's condition and the details you want to address. The specific work included is confirmed with Crown.",
  },
  note: "In the optional message field, mention whether you are interested in Standard or Deep Car Detailing. Car Detailing remains the service selection on the request form.",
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
      heading: text(`The ${name} card subtitle`, 120),
      body: text(`The ${name} card text`, 400),
    })
    .strict();
}

export const carDetailingLevelsSchema = z
  .object({
    eyebrow: text("The small heading", 80),
    headingLead: text("The first line of the heading", 80),
    headingAccent: text("The highlighted line of the heading", 80),
    intro: text("The introduction", 500),
    standard: cardSchema("Standard"),
    deep: cardSchema("Deep"),
    note: z
      .string()
      .trim()
      .max(300, "The note must be 300 characters or fewer."),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseCarDetailingLevelsSettings(
  value: unknown,
): CarDetailingLevelsSettings {
  const parsed = carDetailingLevelsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored Car Detailing levels settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type CarDetailingLevelsFormResult =
  | { ok: true; data: CarDetailingLevelsSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form fields into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseCarDetailingLevelsForm(
  get: (name: string) => string,
): CarDetailingLevelsFormResult {
  const parsed = carDetailingLevelsSchema.safeParse({
    eyebrow: get("eyebrow"),
    headingLead: get("heading_lead"),
    headingAccent: get("heading_accent"),
    intro: get("intro"),
    standard: {
      label: get("standard_label"),
      title: get("standard_title"),
      heading: get("standard_heading"),
      body: get("standard_body"),
    },
    deep: {
      label: get("deep_label"),
      title: get("deep_title"),
      heading: get("deep_heading"),
      body: get("deep_body"),
    },
    note: get("note"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        "Review the Car Detailing levels fields.",
    };
  }
  return { ok: true, data: parsed.data };
}
