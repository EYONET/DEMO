import { z } from "zod";

/** `site_settings.key` that stores the text of the Commercial Cleaning page. */
export const COMMERCIAL_PAGE_KEY = "commercial_cleaning_page";

type Heading = { eyebrow: string; headingLead: string; headingAccent: string };

export type CommercialScopeCard = {
  title: string;
  /** Checklist lines, 1 to 10. */
  tasks: string[];
};

export type CommercialPageSettings = {
  hero: Heading & {
    /** Small line under the heading. Empty hides it. */
    headingSmall: string;
    intro: string;
    buttonLabel: string;
  };
  facilities: Heading & {
    intro: string;
    /** Numbered facility cards, 1 to 12. */
    items: string[];
  };
  scope: Heading & {
    intro: string;
    /** Exactly four checklist cards. The "01 / Checklist" number is added automatically. */
    cards: [CommercialScopeCard, CommercialScopeCard, CommercialScopeCard, CommercialScopeCard];
  };
};

/** The approved copy that was hard-coded on the page before it became editable. */
export const defaultCommercialPageSettings: CommercialPageSettings = {
  hero: {
    eyebrow: "Commercial cleaning",
    headingLead: "Cleaning for",
    headingAccent: "your business",
    headingSmall: "Denver & Metro Area",
    intro:
      "From workplaces to guest-facing facilities, describe the space and the areas you would like to discuss. Include its approximate size and preferred cleaning frequency in your message. The team will follow up about scope and availability.",
    buttonLabel: "Explore facility types",
  },
  facilities: {
    eyebrow: "Commercial spaces",
    headingLead: "Cleaning for a range",
    headingAccent: "of facilities.",
    intro:
      "Share what kind of facility you manage and what areas matter most. The team can discuss the requested scope with you.",
    items: [
      "Office buildings",
      "Apartments and condominiums",
      "Hotels",
      "Restaurants",
      "Country clubs",
      "Fitness centers",
    ],
  },
  scope: {
    eyebrow: "Areas of attention",
    headingLead: "A closer look at",
    headingAccent: "the cleaning scope.",
    intro:
      "Use the checklist to identify areas you would like to discuss. The final task list and scope are confirmed with the team.",
    cards: [
      {
        title: "Restrooms",
        tasks: [
          "Empty waste bins and replace liners.",
          "Clean and sanitize sinks, toilets, urinals, counters, partitions, and grab bars.",
          "Clean mirrors, dispensers, floors, and tiled surfaces.",
          "Refill soap and paper dispensers when supplies are available.",
          "Dust vents and ledges, and spot-clean doors and frames.",
        ],
      },
      {
        title: "Kitchens and break rooms",
        tasks: [
          "Empty waste bins and replace liners.",
          "Clean tables, counters, backsplashes, and sinks.",
          "Clean coffee equipment and sanitize shared touchpoints.",
          "Sweep and mop floors; dust vents, grilles, and ledges.",
          "Clean microwave interiors and exteriors, and wipe refrigerator surfaces and interiors.",
        ],
      },
      {
        title: "Offices and shared interiors",
        tasks: [
          "Remove waste and dust from furniture, desks, counters, phones, and exposed equipment.",
          "Dust partitions, cabinets, chairs, vents, fixtures, and blinds.",
          "Clean entry glass, interior glass, doors, and frames.",
          "Vacuum carpets, including edges and areas beneath desks where accessible.",
          "Wipe visible fingerprints from desks and other suitable surfaces.",
        ],
      },
      {
        title: "Floors and additional areas",
        tasks: [
          "Sweep and mop hard floors.",
          "Vacuum carpeted areas.",
          "Discuss machine care and maintenance for suitable VCT floors.",
          "Ask the team about window-cleaning or deep-carpet requests and their scope.",
        ],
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

function headingShape(prefix: string) {
  return {
    eyebrow: text(`${prefix} small heading`, 80),
    headingLead: text(`${prefix} heading (first line)`, 80),
    headingAccent: optionalText(`${prefix} heading (highlighted line)`, 80),
  };
}

const scopeCard = z
  .object({
    title: text("The checklist card title", 100),
    tasks: z
      .array(text("Each checklist line", 200))
      .min(1, "Add at least one checklist line to each card.")
      .max(10, "Use 10 checklist lines or fewer per card."),
  })
  .strict();

const settingsSchema = z
  .object({
    hero: z
      .object({
        ...headingShape("The top section"),
        headingSmall: optionalText("The line under the heading", 80),
        intro: text("The top section introduction", 500),
        buttonLabel: text("The top section button label", 40),
      })
      .strict(),
    facilities: z
      .object({
        ...headingShape("The facilities section"),
        intro: text("The facilities introduction", 500),
        items: z
          .array(text("Each facility type", 80))
          .min(1, "Add at least one facility type.")
          .max(12, "Use 12 facility types or fewer."),
      })
      .strict(),
    scope: z
      .object({
        ...headingShape("The checklist section"),
        intro: text("The checklist introduction", 500),
        cards: z.tuple([scopeCard, scopeCard, scopeCard, scopeCard]),
      })
      .strict(),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseCommercialPageSettings(value: unknown): CommercialPageSettings {
  const parsed = settingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored Commercial page settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

/** One entry per line; blank lines are ignored. */
export function splitCommercialLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export type CommercialPageFormResult =
  | { ok: true; data: CommercialPageSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseCommercialPageForm(
  get: (name: string) => string,
): CommercialPageFormResult {
  const heading = (prefix: string) => ({
    eyebrow: get(`${prefix}_eyebrow`),
    headingLead: get(`${prefix}_heading_lead`),
    headingAccent: get(`${prefix}_heading_accent`),
  });

  const parsed = settingsSchema.safeParse({
    hero: {
      ...heading("hero"),
      headingSmall: get("hero_heading_small"),
      intro: get("hero_intro"),
      buttonLabel: get("hero_button_label"),
    },
    facilities: {
      ...heading("facilities"),
      intro: get("facilities_intro"),
      items: splitCommercialLines(get("facilities_items")),
    },
    scope: {
      ...heading("scope"),
      intro: get("scope_intro"),
      cards: [1, 2, 3, 4].map((n) => ({
        title: get(`area_${n}_title`),
        tasks: splitCommercialLines(get(`area_${n}_tasks`)),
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
