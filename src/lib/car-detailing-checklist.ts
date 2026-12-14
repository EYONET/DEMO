import { z } from "zod";
import type { ChecklistGroup } from "@/lib/light-deep-page";

/** `site_settings.key` that stores the car detailing Standard / Deep checklist. */
export const CAR_DETAILING_CHECKLIST_KEY = "car_detailing_checklist";

export const CAR_CHECKLIST_LIMITS = {
  maxGroups: 12,
  maxItemsPerGroup: 30,
  maxTotalItems: 100,
} as const;

export type CarDetailingChecklistSettings = {
  /** The section is hidden on the public page until staff turn it on. */
  enabled: boolean;
  eyebrow: string;
  heading: string;
  /** Explanation shown above the table. Paragraphs are separated by a blank line. Empty hides it. */
  intro: string;
  standardLabel: string;
  deepLabel: string;
  groups: ChecklistGroup[];
  /** Line under the table. Empty hides it. */
  note: string;
};

/**
 * Starts hidden and empty: the tasks included in each car detailing level must
 * be entered by staff, so nothing unapproved is published.
 */
export const defaultCarDetailingChecklistSettings: CarDetailingChecklistSettings = {
  enabled: false,
  eyebrow: "Car detailing",
  heading: "Car detailing checklist",
  intro: "",
  standardLabel: "Standard Detailing",
  deepLabel: "Deep Detailing",
  groups: [],
  note: "",
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

const itemSchema = z
  .object({
    label: text("Each checklist item name", 120),
    standard: z.boolean(),
    deep: z.boolean(),
  })
  .strict();

const groupSchema = z
  .object({
    title: text("Each checklist group heading", 120),
    items: z
      .array(itemSchema)
      .min(1, "Each checklist group needs at least one item.")
      .max(
        CAR_CHECKLIST_LIMITS.maxItemsPerGroup,
        `A checklist group can have at most ${CAR_CHECKLIST_LIMITS.maxItemsPerGroup} items.`,
      ),
  })
  .strict();

export const carDetailingChecklistSchema = z
  .object({
    enabled: z.boolean(),
    eyebrow: text("The small heading", 80),
    heading: text("The heading", 120),
    intro: z.string().trim().max(1200, "The explanation must be 1200 characters or fewer."),
    standardLabel: text("The Standard column heading", 40),
    deepLabel: text("The Deep column heading", 40),
    groups: z
      .array(groupSchema)
      .max(
        CAR_CHECKLIST_LIMITS.maxGroups,
        `The checklist can have at most ${CAR_CHECKLIST_LIMITS.maxGroups} groups.`,
      ),
    note: z.string().trim().max(300, "The note must be 300 characters or fewer."),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.enabled && value.groups.length === 0) {
      context.addIssue({
        code: "custom",
        path: ["groups"],
        message: "Add at least one checklist group, or turn the section off.",
      });
    }
    const total = value.groups.reduce((sum, group) => sum + group.items.length, 0);
    if (total > CAR_CHECKLIST_LIMITS.maxTotalItems) {
      context.addIssue({
        code: "custom",
        path: ["groups"],
        message: `The checklist can have at most ${CAR_CHECKLIST_LIMITS.maxTotalItems} items in total.`,
      });
    }
  });

/** Validates stored content. Throws if it is invalid. */
export function parseCarDetailingChecklistSettings(
  value: unknown,
): CarDetailingChecklistSettings {
  const parsed = carDetailingChecklistSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored car detailing checklist settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

/** Paragraphs are separated by a blank line; empty ones are ignored. */
export function splitChecklistParagraphs(value: string): string[] {
  return value
    .split(/\r?\n\s*\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export type CarDetailingChecklistFormResult =
  | { ok: true; data: CarDetailingChecklistSettings }
  | { ok: false; message: string };

const MAX_JSON_FIELD_LENGTH = 60_000;

/** `get` returns the string value of a form field ("" when missing). */
export function parseCarDetailingChecklistForm(
  get: (name: string) => string,
): CarDetailingChecklistFormResult {
  const raw = get("checklist_groups");
  let groups: unknown;
  try {
    if (raw.length === 0 || raw.length > MAX_JSON_FIELD_LENGTH) throw new Error("size");
    groups = JSON.parse(raw) as unknown;
  } catch {
    return {
      ok: false,
      message: "The checklist could not be read. Refresh the page and try again.",
    };
  }

  const parsed = carDetailingChecklistSchema.safeParse({
    enabled: get("enabled") === "on",
    eyebrow: get("eyebrow"),
    heading: get("heading"),
    intro: get("intro"),
    standardLabel: get("standard_label"),
    deepLabel: get("deep_label"),
    groups,
    note: get("note"),
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Review the car detailing checklist.",
    };
  }
  return { ok: true, data: parsed.data };
}
