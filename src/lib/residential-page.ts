import { z } from "zod";

/** `site_settings.key` that stores the text of the Residential Deep Cleaning page. */
export const RESIDENTIAL_PAGE_KEY = "residential_deep_cleaning_page";

export type ApartmentCard = { title: string; description: string };

export type ResidentialPageSettings = {
  hero: {
    eyebrow: string;
    headingLead: string;
    /** Second heading line. Empty hides it. */
    headingAccent: string;
    intro: string;
    primaryButtonLabel: string;
    secondaryButtonLabel: string;
  };
  apartments: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    intro: string;
    /** Link on every card. The card number is added automatically. */
    linkLabel: string;
    /** Exactly three cards. Their pictures are edited separately. */
    cards: [ApartmentCard, ApartmentCard, ApartmentCard];
  };
};

/** The approved copy that was hard-coded on the page before it became editable. */
export const defaultResidentialPageSettings: ResidentialPageSettings = {
  hero: {
    eyebrow: "Residential cleaning",
    headingLead: "Residential Deep Cleaning",
    headingAccent: "Denver & Metro Area",
    intro:
      "A busy schedule can make it hard to keep up with cleaning. Crown is a phone call away, and our experienced cleaners can handle the work while you relax or get on with your day. Explore Standard, Deep, and move-in / move-out options below to discuss what a visit may include. Send an estimate request and the team will follow up about your space and service needs.",
    primaryButtonLabel: "Explore cleaning options",
    secondaryButtonLabel: "How it works",
  },
  apartments: {
    eyebrow: "Homes of different sizes",
    headingLead: "Apartment Cleaning",
    headingAccent: "Services in Colorado",
    intro:
      "Apartment and condo cleaning can be shaped around the layout of your home, shared spaces, and day-to-day routine.",
    linkLabel: "Discuss this service",
    cards: [
      {
        title: "Professional Cleaning for Apartments",
        description:
          "Apartment living has plenty of conveniences, but keeping everything clean can be difficult when life is busy. Crown’s apartment cleaning is designed to help you enjoy a spotless living space without the hassle.",
      },
      {
        title: "Condo Cleaning",
        description:
          "Condos can have distinct layouts and shared spaces that call for specialized cleaning. Crown’s condo-cleaning approach considers the needs of your home, including both the interior of your unit and common areas.",
      },
      {
        title: "Other Apartment Cleaning Services",
        description:
          "Crown takes pride in offering exceptional cleaning services for other residential properties. The goal is to make your apartment a place you enjoy coming home to, with flexible scheduling to fit a busy lifestyle. Compare the home-cleaning options above to explore the types of cleaning available.",
      },
    ],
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

const card = z
  .object({
    title: text("The apartment card title", 100),
    description: text("The apartment card text", 500),
  })
  .strict();

const settingsSchema = z
  .object({
    hero: z
      .object({
        eyebrow: text("The small heading", 80),
        headingLead: text("The heading (first line)", 80),
        headingAccent: optionalText("The heading (second line)", 80),
        intro: text("The introduction", 800),
        primaryButtonLabel: text("The main button label", 40),
        secondaryButtonLabel: text("The second button label", 40),
      })
      .strict(),
    apartments: z
      .object({
        eyebrow: text("The apartment section small heading", 80),
        headingLead: text("The apartment section heading (first line)", 80),
        headingAccent: optionalText("The apartment section heading (second line)", 80),
        intro: text("The apartment section introduction", 500),
        linkLabel: text("The card link label", 40),
        cards: z.tuple([card, card, card]),
      })
      .strict(),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseResidentialPageSettings(value: unknown): ResidentialPageSettings {
  const parsed = settingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored Residential page settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type ResidentialPageFormResult =
  | { ok: true; data: ResidentialPageSettings }
  | { ok: false; message: string };

/** Turns the CMS form into validated settings. `get` returns "" for a missing field. */
export function parseResidentialPageForm(
  get: (name: string) => string,
): ResidentialPageFormResult {
  const parsed = settingsSchema.safeParse({
    hero: {
      eyebrow: get("hero_eyebrow"),
      headingLead: get("hero_heading_lead"),
      headingAccent: get("hero_heading_accent"),
      intro: get("hero_intro"),
      primaryButtonLabel: get("hero_primary_button_label"),
      secondaryButtonLabel: get("hero_secondary_button_label"),
    },
    apartments: {
      eyebrow: get("apartments_eyebrow"),
      headingLead: get("apartments_heading_lead"),
      headingAccent: get("apartments_heading_accent"),
      intro: get("apartments_intro"),
      linkLabel: get("apartments_link_label"),
      cards: [1, 2, 3].map((n) => ({
        title: get(`apartment_${n}_title`),
        description: get(`apartment_${n}_description`),
      })),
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
