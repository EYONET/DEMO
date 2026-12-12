import { z } from "zod";

/** `site_settings.key` that stores the /about page content. */
export const ABOUT_PAGE_KEY = "about_page";

/** Where the homepage About section links to. */
export const ABOUT_PAGE_HREF = "/about";

export type AboutPageSectionKey = "main" | "second";

export type AboutPageSection = {
  eyebrow: string;
  headingLead: string;
  /** Second, highlighted heading line. May be empty. */
  headingAccent: string;
  /** Plain text. Paragraphs are separated by a blank line. */
  body: string;
  /** Path of an uploaded image in the site-media bucket, or null for the stock image. */
  imagePath: string | null;
  imageAlt: string;
  isProjectPhoto: boolean;
};

export type AboutPageSettings = Record<AboutPageSectionKey, AboutPageSection>;

export const DEFAULT_ABOUT_MAIN_IMAGE_ALT =
  "A bright, tidy living room with natural light";
export const DEFAULT_ABOUT_SECOND_IMAGE_ALT =
  "A clean, well-kept interior";

/** Approved starting copy. Both images start as illustrative stock photos. */
export const defaultAboutPageSettings: AboutPageSettings = {
  main: {
    eyebrow: "About Crown",
    headingLead: "Cleaning that starts",
    headingAccent: "with a conversation.",
    body: [
      "Crown Cleaning Solutions serves Denver and the surrounding metro area, with coverage confirmed by ZIP code. Our listed services include Commercial Cleaning, Carpet Cleaning, Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning, Post-Construction Cleaning, and Car Detailing.",
      "Every request starts with a direct conversation rather than an automated booking. A team member follows up to review your space, confirm service-area coverage and scope, and coordinate availability with you.",
      "The right clean begins with understanding the space, who uses it, and what matters most to you. That is why we ask questions first, so the work we arrange fits your home, business, or vehicle.",
    ].join("\n\n"),
    imagePath: null,
    imageAlt: DEFAULT_ABOUT_MAIN_IMAGE_ALT,
    isProjectPhoto: false,
  },
  second: {
    eyebrow: "Our approach",
    headingLead: "Clear communication",
    headingAccent: "from first inquiry.",
    body: [
      "Submitting an inquiry is not an appointment. After you get in touch, a team member reviews your request, discusses your needs, and confirms service and availability with you before anything is scheduled.",
      "Have a question before you reach out? Call or email the team during business hours, or send an estimate request and we will follow up.",
    ].join("\n\n"),
    imagePath: null,
    imageAlt: DEFAULT_ABOUT_SECOND_IMAGE_ALT,
    isProjectPhoto: false,
  },
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

const copyShape = {
  eyebrow: text("The small heading", 120),
  headingLead: text("The heading (first line)", 120),
  headingAccent: z
    .string()
    .trim()
    .max(120, "The heading (highlighted line) must be 120 characters or fewer."),
  body: text("The text", 4000),
};

const sectionSchema = z
  .object({
    ...copyShape,
    imagePath: z.string().trim().min(1).max(300).nullable(),
    imageAlt: text("The image description", 300),
    isProjectPhoto: z.boolean(),
  })
  .strict();

export const aboutPageSchema = z
  .object({ main: sectionSchema, second: sectionSchema })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseAboutPageSettings(value: unknown): AboutPageSettings {
  const parsed = aboutPageSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored About page settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type AboutPageCopy = Pick<
  AboutPageSection,
  "eyebrow" | "headingLead" | "headingAccent" | "body"
>;

export type AboutPageCopyFormResult =
  | { ok: true; data: AboutPageCopy }
  | { ok: false; message: string };

/**
 * Turns the CMS copy form into validated text for one section.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseAboutPageCopyForm(
  get: (name: string) => string,
): AboutPageCopyFormResult {
  const parsed = z.object(copyShape).strict().safeParse({
    eyebrow: get("eyebrow"),
    headingLead: get("heading_lead"),
    headingAccent: get("heading_accent"),
    body: get("body"),
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Review the About page text.",
    };
  }
  return { ok: true, data: parsed.data };
}

/** Splits the body into paragraphs (blank line = new paragraph). */
export function splitAboutParagraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
