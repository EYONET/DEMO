import { z } from "zod";

/** `site_settings.key` that stores the Standard & Deep Cleaning page content. */
export const LIGHT_DEEP_PAGE_KEY = "light_deep_page";

export const LIGHT_DEEP_PAGE_LIMITS = {
  maxGroups: 12,
  maxItemsPerGroup: 30,
  maxTotalItems: 100,
  maxAddons: 20,
} as const;

export type ChecklistItem = {
  label: string;
  standard: boolean;
  deep: boolean;
};

export type ChecklistGroup = {
  title: string;
  items: ChecklistItem[];
};

export type LightDeepPageSettings = {
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    intro: string;
  };
  /** Empty string hides the supplies banner. */
  suppliesNote: string;
  checklist: {
    eyebrow: string;
    heading: string;
    standardLabel: string;
    deepLabel: string;
    groups: ChecklistGroup[];
  };
  /** An empty `items` list hides the add-ons row. */
  addons: {
    label: string;
    items: string[];
  };
  vehicleNote: {
    enabled: boolean;
    eyebrow: string;
    heading: string;
    body: string;
    buttonLabel: string;
  };
  cta: {
    text: string;
    buttonLabel: string;
  };
};

/** Where the fixed buttons on the page point. These are not CMS-editable. */
export const LIGHT_DEEP_VEHICLE_HREF = "/services/car-detailing";
export const LIGHT_DEEP_CTA_HREF = "/#quote";

/** The approved copy that was hard-coded before this page became editable. */
export const defaultLightDeepPageSettings: LightDeepPageSettings = {
  hero: {
    eyebrow: "Cleaning options",
    titleLead: "Standard and Deep",
    titleAccent: "Cleaning.",
    intro:
      "Standard and Deep options are available for residential cleaning and car detailing. The checklist and add-ons on this page apply to residential cleaning only; vehicle tasks are discussed separately with the team.",
  },
  suppliesNote:
    "For residential Standard and Deep Cleaning, Crown brings its own cleaning supplies.",
  checklist: {
    eyebrow: "Residential cleaning only",
    heading: "Home cleaning checklist",
    standardLabel: "Standard Cleaning",
    deepLabel: "Deep Cleaning",
    groups: [
      {
        title: "Bathroom area",
        items: [
          { label: "Bath and shower", standard: true, deep: true },
          { label: "Toilet", standard: true, deep: true },
          { label: "Sinks", standard: true, deep: true },
          { label: "Mirror", standard: true, deep: true },
          { label: "Vacuum all carpeted areas", standard: true, deep: true },
          { label: "Take out trash and replace liners", standard: true, deep: true },
        ],
      },
      {
        title: "Dust all areas",
        items: [
          { label: "Furniture surfaces", standard: true, deep: true },
          { label: "Light fixtures", standard: true, deep: true },
          { label: "Ceiling fans", standard: true, deep: true },
          { label: "Sweeping", standard: true, deep: true },
          { label: "Mopping", standard: true, deep: true },
        ],
      },
      {
        title: "Kitchen area",
        items: [
          { label: "Clean sink area", standard: true, deep: true },
          { label: "Outside of kitchen cabinets", standard: true, deep: true },
          { label: "Clean stove", standard: true, deep: true },
          { label: "Countertops", standard: true, deep: true },
          { label: "Wipe down outside of appliances", standard: true, deep: true },
        ],
      },
      {
        title: "Clean inside of appliances",
        items: [
          { label: "Microwave", standard: true, deep: true },
          { label: "Refrigerator", standard: false, deep: true },
          { label: "Dishwasher", standard: false, deep: true },
          { label: "Oven", standard: false, deep: true },
          { label: "Clean windows and window sills", standard: false, deep: true },
          { label: "Baseboards", standard: false, deep: true },
        ],
      },
    ],
  },
  addons: {
    label: "Residential add-ons: not included, but available by request",
    items: ["Laundry", "Patio sweeping", "Walls", "Garage cleaning", "Carpet cleaning"],
  },
  vehicleNote: {
    enabled: true,
    eyebrow: "Car detailing",
    heading: "Standard and Deep options for vehicles",
    body: "The home checklist above does not describe vehicle detailing tasks. Share your preferred level and vehicle needs on the Car Detailing page so the team can confirm the requested scope.",
    buttonLabel: "Explore Car Detailing",
  },
  cta: {
    text: "Have questions about residential Standard or Deep Cleaning?",
    buttonLabel: "Request an estimate",
  },
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

const checklistItemSchema = z
  .object({
    label: text("Each checklist item name", 120),
    standard: z.boolean(),
    deep: z.boolean(),
  })
  .strict();

const checklistGroupSchema = z
  .object({
    title: text("Each checklist group heading", 120),
    items: z
      .array(checklistItemSchema)
      .min(1, "Each checklist group needs at least one item.")
      .max(
        LIGHT_DEEP_PAGE_LIMITS.maxItemsPerGroup,
        `A checklist group can have at most ${LIGHT_DEEP_PAGE_LIMITS.maxItemsPerGroup} items.`,
      ),
  })
  .strict();

export const lightDeepPageSchema = z
  .object({
    hero: z
      .object({
        eyebrow: text("The small heading", 80),
        titleLead: text("The first part of the title", 80),
        titleAccent: text("The highlighted part of the title", 80),
        intro: text("The introduction", 600),
      })
      .strict(),
    suppliesNote: z
      .string()
      .trim()
      .max(300, "The supplies note must be 300 characters or fewer."),
    checklist: z
      .object({
        eyebrow: text("The checklist small heading", 80),
        heading: text("The checklist heading", 120),
        standardLabel: text("The Standard column heading", 40),
        deepLabel: text("The Deep column heading", 40),
        groups: z
          .array(checklistGroupSchema)
          .min(1, "Add at least one checklist group.")
          .max(
            LIGHT_DEEP_PAGE_LIMITS.maxGroups,
            `The checklist can have at most ${LIGHT_DEEP_PAGE_LIMITS.maxGroups} groups.`,
          ),
      })
      .strict()
      .superRefine((checklist, context) => {
        const total = checklist.groups.reduce(
          (sum, group) => sum + group.items.length,
          0,
        );
        if (total > LIGHT_DEEP_PAGE_LIMITS.maxTotalItems) {
          context.addIssue({
            code: "custom",
            path: ["groups"],
            message: `The checklist can have at most ${LIGHT_DEEP_PAGE_LIMITS.maxTotalItems} items in total.`,
          });
        }
      }),
    addons: z
      .object({
        label: text("The add-ons label", 120),
        items: z
          .array(text("Each add-on", 60))
          .max(
            LIGHT_DEEP_PAGE_LIMITS.maxAddons,
            `There can be at most ${LIGHT_DEEP_PAGE_LIMITS.maxAddons} add-ons.`,
          ),
      })
      .strict(),
    vehicleNote: z
      .object({
        enabled: z.boolean(),
        eyebrow: text("The car detailing small heading", 80),
        heading: text("The car detailing heading", 160),
        body: text("The car detailing text", 600),
        buttonLabel: text("The car detailing button label", 60),
      })
      .strict(),
    cta: z
      .object({
        text: text("The estimate bar text", 200),
        buttonLabel: text("The estimate button label", 60),
      })
      .strict(),
  })
  .strict();

/** Validates stored or submitted content. Throws if it is invalid. */
export function parseLightDeepPageSettings(value: unknown): LightDeepPageSettings {
  const parsed = lightDeepPageSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored Standard and Deep Cleaning page settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type LightDeepPageFormResult =
  | { ok: true; data: LightDeepPageSettings }
  | { ok: false; message: string };

const MAX_JSON_FIELD_LENGTH = 60_000;

function readJsonField(raw: string): { ok: true; value: unknown } | { ok: false } {
  if (raw.length === 0 || raw.length > MAX_JSON_FIELD_LENGTH) return { ok: false };
  try {
    return { ok: true, value: JSON.parse(raw) as unknown };
  } catch {
    return { ok: false };
  }
}

/**
 * Turns the CMS form fields into validated page settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseLightDeepPageForm(
  get: (name: string) => string,
): LightDeepPageFormResult {
  const groups = readJsonField(get("checklist_groups"));
  const addons = readJsonField(get("addon_items"));
  if (!groups.ok || !addons.ok) {
    return {
      ok: false,
      message:
        "The checklist could not be read. Refresh the page and try again.",
    };
  }

  const parsed = lightDeepPageSchema.safeParse({
    hero: {
      eyebrow: get("hero_eyebrow"),
      titleLead: get("hero_title_lead"),
      titleAccent: get("hero_title_accent"),
      intro: get("hero_intro"),
    },
    suppliesNote: get("supplies_note"),
    checklist: {
      eyebrow: get("checklist_eyebrow"),
      heading: get("checklist_heading"),
      standardLabel: get("standard_label"),
      deepLabel: get("deep_label"),
      groups: groups.value,
    },
    addons: {
      label: get("addons_label"),
      items: addons.value,
    },
    vehicleNote: {
      enabled: get("vehicle_enabled") === "on",
      eyebrow: get("vehicle_eyebrow"),
      heading: get("vehicle_heading"),
      body: get("vehicle_body"),
      buttonLabel: get("vehicle_button_label"),
    },
    cta: {
      text: get("cta_text"),
      buttonLabel: get("cta_button_label"),
    },
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        "Review the Standard and Deep Cleaning page fields.",
    };
  }
  return { ok: true, data: parsed.data };
}
