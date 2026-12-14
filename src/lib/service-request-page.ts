import { z } from "zod";

/** The three "request" service pages that share one layout and one editor. */
export const SERVICE_REQUEST_PAGE_OPTIONS = [
  { slug: "carpet-cleaning", label: "Carpet Cleaning" },
  { slug: "upholstery-cleaning", label: "Upholstery Cleaning" },
  { slug: "post-construction-cleaning", label: "Post-Construction Cleaning" },
] as const;

export type ServiceRequestPageSlug =
  (typeof SERVICE_REQUEST_PAGE_OPTIONS)[number]["slug"];

export function isServiceRequestPageSlug(
  value: string,
): value is ServiceRequestPageSlug {
  return SERVICE_REQUEST_PAGE_OPTIONS.some((option) => option.slug === value);
}

/** `site_settings.key` that stores the page text of one service. */
export function serviceRequestPageKey(slug: ServiceRequestPageSlug): string {
  return `service_request_page_${slug}`;
}

/** Service pages whose hero image is editable in the CMS. */
export const SERVICE_HERO_IMAGE_OPTIONS = [
  ...SERVICE_REQUEST_PAGE_OPTIONS,
  { slug: "move-in-move-out-cleaning", label: "Move-In / Move-Out Cleaning" },
  { slug: "commercial-cleaning", label: "Commercial Cleaning" },
  { slug: "residential-deep-cleaning", label: "Residential Deep Cleaning" },
  { slug: "car-detailing", label: "Car Detailing" },
  { slug: "residential-apartment-1", label: "Residential: apartment card 1" },
  { slug: "residential-apartment-2", label: "Residential: apartment card 2" },
  { slug: "residential-apartment-3", label: "Residential: apartment card 3" },
] as const;

export type ServiceHeroImageSlug =
  (typeof SERVICE_HERO_IMAGE_OPTIONS)[number]["slug"];

export function isServiceHeroImageSlug(value: string): value is ServiceHeroImageSlug {
  return SERVICE_HERO_IMAGE_OPTIONS.some((option) => option.slug === value);
}

/** `site_settings.key` that stores the hero image of one service page. */
export function serviceRequestImageKey(slug: ServiceHeroImageSlug): string {
  return `service_request_image_${slug}`;
}

export type ServiceRequestImageSettings = {
  /** Path of an uploaded image in the site-media bucket, or null for the stock image. */
  imagePath: string | null;
  imageAlt: string;
  isProjectPhoto: boolean;
};

export const defaultServiceRequestImageSettings: Record<
  ServiceHeroImageSlug,
  ServiceRequestImageSettings
> = {
  "carpet-cleaning": {
    imagePath: null,
    imageAlt: "Illustrative stock image of a carpeted room; not Crown project work",
    isProjectPhoto: false,
  },
  "upholstery-cleaning": {
    imagePath: null,
    imageAlt: "Illustrative stock image of upholstered furniture; not Crown project work",
    isProjectPhoto: false,
  },
  "post-construction-cleaning": {
    imagePath: null,
    imageAlt: "Illustrative stock image of a construction work area; not Crown project work",
    isProjectPhoto: false,
  },
  "move-in-move-out-cleaning": {
    imagePath: null,
    imageAlt: "Illustrative stock image of a home interior; not Crown project work",
    isProjectPhoto: false,
  },
  "commercial-cleaning": {
    imagePath: null,
    imageAlt: "Illustrative stock image of a commercial interior; not Crown project work",
    isProjectPhoto: false,
  },
  "residential-deep-cleaning": {
    imagePath: null,
    imageAlt: "Illustrative stock image of a clean home; not Crown project work",
    isProjectPhoto: false,
  },
  "car-detailing": {
    imagePath: null,
    imageAlt: "Illustrative stock image of a car; not Crown project work",
    isProjectPhoto: false,
  },
  "residential-apartment-1": {
    imagePath: null,
    imageAlt: "A flat mop cleaning an apartment floor",
    isProjectPhoto: false,
  },
  "residential-apartment-2": {
    imagePath: null,
    imageAlt: "Cleaning team members working together",
    isProjectPhoto: false,
  },
  "residential-apartment-3": {
    imagePath: null,
    imageAlt: "A cleaner vacuuming a living room",
    isProjectPhoto: false,
  },
};

export type ServiceRequestPageSettings = {
  hero: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    /** Small line under the heading. Empty hides it. */
    headingSmall: string;
    intro: string;
    buttonLabel: string;
  };
  details: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    intro: string;
    /** Numbered cards, 1 to 8. */
    items: string[];
    /** Line under the cards. Empty hides it. */
    note: string;
  };
};

const SMALL_LINE = "Denver & Metro Area";
const BUTTON = "Details to share";

/** The approved copy that was hard-coded on each page before it became editable. */
export const defaultServiceRequestPageSettings: Record<
  ServiceRequestPageSlug,
  ServiceRequestPageSettings
> = {
  "carpet-cleaning": {
    hero: {
      eyebrow: "Carpet cleaning",
      headingLead: "Carpet care",
      headingAccent: "for your space",
      headingSmall: SMALL_LINE,
      intro:
        "Tell Crown about the carpeted areas you would like to discuss. Add room count, stairs, floors, and any special requests to your message so the team can follow up about scope and availability.",
      buttonLabel: BUTTON,
    },
    details: {
      eyebrow: "Help us understand your request",
      headingLead: "A few details help",
      headingAccent: "start the conversation.",
      intro:
        "The shared estimate form keeps things simple. Use its message field for any details or requests you want the team to review.",
      items: [
        "Property type and approximate number of rooms",
        "Larger carpeted areas and stairs",
        "Which floors have carpet",
        "Pet-related concerns or other priorities",
      ],
      note: "If you have pet-related concerns or a preferred drying window, mention them in your request. The team can discuss options and availability with you.",
    },
  },
  "upholstery-cleaning": {
    hero: {
      eyebrow: "Upholstery cleaning",
      headingLead: "Care for",
      headingAccent: "upholstered furnishings",
      headingSmall: SMALL_LINE,
      intro:
        "Tell Crown which upholstered items you would like to discuss and what you would like the team to know. They will follow up to discuss the requested scope and availability.",
      buttonLabel: BUTTON,
    },
    details: {
      eyebrow: "Help us understand your request",
      headingLead: "Start with a few",
      headingAccent: "useful details.",
      intro:
        "There is no separate furniture checklist on this page. Use the optional message field to describe what you would like Crown to review.",
      items: [
        "Type of upholstered item",
        "How many pieces you would like to discuss",
        "Any particular areas or concerns",
        "Your ZIP code and preferred way to be contacted",
      ],
      note: "Cleaning methods, fabric suitability, and the final task list are confirmed with Crown before service.",
    },
  },
  "post-construction-cleaning": {
    hero: {
      eyebrow: "Post-construction cleaning",
      headingLead: "A new space",
      headingAccent: "after the work",
      headingSmall: SMALL_LINE,
      intro:
        "Share a few details about the property and project so Crown can follow up to discuss your post-construction cleaning request, scope, and availability.",
      buttonLabel: BUTTON,
    },
    details: {
      eyebrow: "Help us understand the project",
      headingLead: "Put the important",
      headingAccent: "context in your request.",
      intro:
        "Use the optional message field to describe the space and what you would like the team to review. The requested scope is confirmed with Crown.",
      items: [
        "Type of property and areas to discuss",
        "Current stage of the project",
        "Approximate size of the areas",
        "Your ZIP code and preferred way to be contacted",
      ],
      note: "Worksite conditions, requested tasks, and timing are discussed with Crown. An inquiry does not confirm that a project is within scope or reserve a service date.",
    },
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
  return z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`);
}

const settingsSchema = z
  .object({
    hero: z
      .object({
        eyebrow: text("The small heading", 80),
        headingLead: text("The heading (first line)", 80),
        headingAccent: optionalText("The heading (highlighted line)", 80),
        headingSmall: optionalText("The line under the heading", 80),
        intro: text("The introduction", 500),
        buttonLabel: text("The button label", 40),
      })
      .strict(),
    details: z
      .object({
        eyebrow: text("The details small heading", 80),
        headingLead: text("The details heading (first line)", 80),
        headingAccent: optionalText("The details heading (highlighted line)", 80),
        intro: text("The details introduction", 500),
        items: z
          .array(text("Each detail", 120))
          .min(1, "Add at least one detail.")
          .max(8, "Use 8 details or fewer."),
        note: optionalText("The note", 500),
      })
      .strict(),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseServiceRequestPageSettings(
  value: unknown,
): ServiceRequestPageSettings {
  const parsed = settingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored service page settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

/** One detail per line; blank lines are ignored. */
export function splitDetailLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export type ServiceRequestPageFormResult =
  | { ok: true; slug: ServiceRequestPageSlug; data: ServiceRequestPageSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseServiceRequestPageForm(
  get: (name: string) => string,
): ServiceRequestPageFormResult {
  const slug = get("slug");
  if (!isServiceRequestPageSlug(slug)) {
    return { ok: false, message: "Choose a valid service page." };
  }

  const parsed = settingsSchema.safeParse({
    hero: {
      eyebrow: get("hero_eyebrow"),
      headingLead: get("hero_heading_lead"),
      headingAccent: get("hero_heading_accent"),
      headingSmall: get("hero_heading_small"),
      intro: get("hero_intro"),
      buttonLabel: get("hero_button_label"),
    },
    details: {
      eyebrow: get("details_eyebrow"),
      headingLead: get("details_heading_lead"),
      headingAccent: get("details_heading_accent"),
      intro: get("details_intro"),
      items: splitDetailLines(get("details_items")),
      note: get("details_note"),
    },
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Review the page text.",
    };
  }
  return { ok: true, slug, data: parsed.data };
}

const imageSchema = z
  .object({
    imagePath: z.string().trim().min(1).max(300).nullable(),
    imageAlt: text("The image description", 300),
    isProjectPhoto: z.boolean(),
  })
  .strict();

/** Validates a stored hero image. Throws if it is invalid. */
export function parseServiceRequestImageSettings(
  value: unknown,
): ServiceRequestImageSettings {
  const parsed = imageSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored service page image settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}
