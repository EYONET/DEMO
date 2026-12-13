import { z } from "zod";

/** `site_settings.key` that stores the text of the Move-In / Move-Out page. */
export const MOVE_IN_MOVE_OUT_PAGE_KEY = "move_in_move_out_page";

type Heading = { eyebrow: string; headingLead: string; headingAccent: string };

export type MoveOptionCard = { label: string; title: string; body: string; linkLabel: string };
export type MoveReasonCard = { title: string; body: string };

export type MoveInMoveOutPageSettings = {
  hero: Heading & {
    /** Small line under the heading. Empty hides it. */
    headingSmall: string;
    intro: string;
    buttonLabel: string;
  };
  options: Heading & {
    intro: string;
    /** Exactly two cards: move-out first, then move-in. The "01 /" number is added automatically. */
    cards: [MoveOptionCard, MoveOptionCard];
  };
  reasons: Heading & {
    intro: string;
    /** Exactly three cards. The number is added automatically. */
    cards: [MoveReasonCard, MoveReasonCard, MoveReasonCard];
  };
  about: Heading & {
    /** Plain text. Paragraphs are separated by a blank line. */
    body: string;
    buttonLabel: string;
  };
};

/** The approved copy that was hard-coded on the page before it became editable. */
export const defaultMoveInMoveOutPageSettings: MoveInMoveOutPageSettings = {
  hero: {
    eyebrow: "A fresh start for your next chapter",
    headingLead: "Move-In / Move-Out",
    headingAccent: "Cleaning Services",
    headingSmall: "Denver & Metro Area",
    intro:
      "Moving brings enough to organize. Whether you’re preparing to leave or settle in, share the details that matter—from floor care to the inside of cabinets or appliances. The team will follow up to discuss the requested scope and availability.",
    buttonLabel: "Request an estimate",
  },
  options: {
    eyebrow: "Cleaning around a move",
    headingLead: "Two moments.",
    headingAccent: "One fresh start.",
    intro:
      "Moving out and moving in come with different priorities. Tell Crown which stage you’re at and what you’d like to discuss.",
    cards: [
      {
        label: "Move-out",
        title: "Prepare for the handoff",
        body: "A move-out request can help you plan around packing and the transition. Share the rooms and tasks you want to discuss, including floor care or cabinet and appliance interiors.",
        linkLabel: "Request move-out cleaning",
      },
      {
        label: "Move-in",
        title: "Settle into your next space",
        body: "Before you unpack, describe what matters for the space you’re moving into. The team can discuss your requested tasks and confirm the service details with you.",
        linkLabel: "Request move-in cleaning",
      },
    ],
  },
  reasons: {
    eyebrow: "A little more breathing room",
    headingLead: "Make space for",
    headingAccent: "what comes next.",
    intro:
      "A move has plenty of moving parts. A clear request helps you share your priorities before the team follows up.",
    cards: [
      {
        title: "Save time for the move",
        body: "Add cleaning to your plan and keep your attention on the many other details involved in a move.",
      },
      {
        title: "Make your priorities clear",
        body: "Note the property type, approximate size, and whether you need move-in or move-out cleaning so the team can discuss your request.",
      },
      {
        title: "Plan with fewer unknowns",
        body: "Share your ZIP code and preferred details. The team will confirm coverage, scope, and availability with you.",
      },
    ],
  },
  about: {
    eyebrow: "About this service",
    headingLead: "A clean transition,",
    headingAccent: "planned together.",
    body: [
      "Crown Cleaning Solutions offers move-in and move-out cleaning requests in Denver and the surrounding metro area. Share the type of move, property details, and areas you’d like to discuss.",
      "A team member will follow up to clarify the requested scope and availability. Submitting a request does not reserve a date or confirm an appointment.",
    ].join("\n\n"),
    buttonLabel: "Share your request",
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

const optionCard = z
  .object({
    label: text("The option label", 40),
    title: text("The option title", 100),
    body: text("The option text", 400),
    linkLabel: text("The option link label", 60),
  })
  .strict();

const reasonCard = z
  .object({ title: text("The card title", 100), body: text("The card text", 400) })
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
    options: z
      .object({
        ...headingShape("The options section"),
        intro: text("The options introduction", 500),
        cards: z.tuple([optionCard, optionCard]),
      })
      .strict(),
    reasons: z
      .object({
        ...headingShape("The reasons section"),
        intro: text("The reasons introduction", 500),
        cards: z.tuple([reasonCard, reasonCard, reasonCard]),
      })
      .strict(),
    about: z
      .object({
        ...headingShape("The about section"),
        body: text("The about text", 2000),
        buttonLabel: text("The about button label", 40),
      })
      .strict(),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseMoveInMoveOutPageSettings(value: unknown): MoveInMoveOutPageSettings {
  const parsed = settingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored Move-In / Move-Out page settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type MoveInMoveOutPageFormResult =
  | { ok: true; data: MoveInMoveOutPageSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseMoveInMoveOutPageForm(
  get: (name: string) => string,
): MoveInMoveOutPageFormResult {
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
    options: {
      ...heading("options"),
      intro: get("options_intro"),
      cards: [1, 2].map((n) => ({
        label: get(`option_${n}_label`),
        title: get(`option_${n}_title`),
        body: get(`option_${n}_body`),
        linkLabel: get(`option_${n}_link_label`),
      })),
    },
    reasons: {
      ...heading("reasons"),
      intro: get("reasons_intro"),
      cards: [1, 2, 3].map((n) => ({
        title: get(`reason_${n}_title`),
        body: get(`reason_${n}_body`),
      })),
    },
    about: {
      ...heading("about"),
      body: get("about_body"),
      buttonLabel: get("about_button_label"),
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

/** Splits the about text into paragraphs (blank line = new paragraph). */
export function splitMoveParagraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
