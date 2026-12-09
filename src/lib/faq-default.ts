/**
 * The default guided FAQ (click-only question tree) shown on the homepage
 * until a complete tree is published in the CMS. Source: "Crown Cleaning
 * Services — Guided FAQ Builder Spec", version 2 (verified with the client).
 *
 * Phone, email and business hours come from the CMS contact settings so the
 * answers always match the rest of the site.
 */

export type FaqContact = {
  phone: string | null;
  email: string | null;
  businessHours: string | null;
};

/** What the visitor picked during the "Get a quote & book" steps. */
export type FaqChoices = {
  type?: string;
  size?: string;
  cond?: string;
  time?: string;
};

export type FaqButton = {
  label: string;
  /** Node to open when clicked. */
  target?: string;
  /** Link to open instead (tel:, mailto: or a page address starting with "/"). */
  href?: string;
  tone?: "back" | "team";
  /** Remember this button's label as the visitor's choice for the summary. */
  record?: keyof FaqChoices;
};

type Resolver<T> = T | ((choices: FaqChoices) => T);

export type FaqNodeDef = {
  bubbles: Resolver<string[]>;
  buttons: Resolver<FaqButton[]>;
};

export type DefaultFaqTree = {
  rootId: string;
  /** Pinned note shown once at the top of the chat. */
  scopeNote: string;
  nodes: Record<string, FaqNodeDef>;
};

export const FAQ_SERVICE_AREA_HREF = "/#service-area";
export const FAQ_ESTIMATE_HREF = "/#quote";

export const ID = {
  MAIN: "00_MAIN",
  SERVICES: "01_SERVICES",
  TYPE: "02A_TYPE",
  SIZE: "02B_SIZE",
  COND: "02C_COND",
  TIME: "02D_TIME",
  DONE: "02E_DONE",
  CONFIRM: "02F_CONFIRM",
  PRICING: "03_PRICING",
  SAFETY: "04_SAFETY",
  TIMING: "05_TIMING",
  HELP: "06_HELP",
  COMPARE: "06A_COMPARE",
  HANDOFF: "06C_HANDOFF",
} as const;

function go(
  label: string,
  target: string,
  extra: Partial<FaqButton> = {},
): FaqButton {
  return { label, target, ...extra };
}

const back = (label: string, target: string) => go(label, target, { tone: "back" });

const SIZES = {
  home: ["1–2 Rooms", "3–4 Rooms", "Villa / Large Home"],
  car: ["Sedan / Hatch", "SUV / 4x4", "Van / Large Vehicle"],
  other: ["Small", "Medium", "Large"],
};

function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function buildDefaultFaqTree(contact: FaqContact): DefaultFaqTree {
  const { phone, email, businessHours } = contact;

  const bM = back("← Main questions", ID.MAIN);
  const bS = back("← Cleaning services", ID.SERVICES);
  const bP = back("← Pricing & policies", ID.PRICING);
  const bF = back("← Supplies & safety", ID.SAFETY);
  const bT = back("← Booking & timing", ID.TIMING);
  const bH = back("← Help & support", ID.HELP);
  const Q = go("Get a quote & book", ID.TYPE);
  const TEAM = go("Speak with Our Team", ID.HANDOFF, { tone: "team" });
  const CMP = go("Standard vs. Deep Clean", ID.COMPARE);

  const contactButtons: FaqButton[] = [
    ...(phone ? [{ label: "Call Us", href: phoneHref(phone), tone: "team" as const }] : []),
    ...(email ? [{ label: "Email Us", href: `mailto:${email}`, tone: "team" as const }] : []),
  ];

  const contactLine =
    phone && email
      ? `Call ${phone} or email ${email}.`
      : phone
        ? `Call ${phone}.`
        : email
          ? `Email ${email}.`
          : "Tap Speak with Our Team to reach us.";

  const nodes: Record<string, FaqNodeDef> = {
    [ID.MAIN]: {
      bubbles: ["Welcome to Crown Cleaning assistant.", "Choose a question to get started."],
      buttons: [
        go("Cleaning services", ID.SERVICES),
        Q,
        go("Pricing, quotes & policies", ID.PRICING),
        go("Supplies, safety, pets & access", ID.SAFETY),
        go("Booking, timing & coverage", ID.TIMING),
        go("Help choosing / Speak with team", ID.HELP),
      ],
    },

    // ---- Cleaning services
    [ID.SERVICES]: {
      bubbles: [
        "I can help you explore the services listed by the company.",
        "Which service would you like to learn about?",
      ],
      buttons: [
        go("Commercial Cleaning", "01A_COMMERCIAL"),
        go("Carpet Cleaning", "01B_CARPET"),
        go("Upholstery Cleaning", "01C_UPHOLSTERY"),
        go("Move-in / Move-out Cleaning", "01D_MOVE"),
        go("Residential Deep Cleaning", "01E_RES_DEEP"),
        go("Post-Construction Cleaning", "01F_POST_CONST"),
        go("Car Detailing", "01G_CAR"),
        bM,
      ],
    },
    "01A_COMMERCIAL": {
      bubbles: ["Customizable cleaning routines for offices, shops, clinics, workspaces, reception areas, glass, restrooms, and break areas, scheduled around business hours."],
      buttons: [Q, bS, bM],
    },
    "01B_CARPET": {
      bubbles: ["Targeted carpet care to address dirt, spots, and high-traffic wear; counts as an extra add-on or dedicated service with upfront scope confirmation."],
      buttons: [Q, bS, bM],
    },
    "01C_UPHOLSTERY": {
      bubbles: ["Careful cleaning for sofas and upholstered seating to tackle buildup and marks; treated as an add-on or separate scope with upfront confirmation."],
      buttons: [Q, bS, bM],
    },
    "01D_MOVE": {
      bubbles: ["Prepares a property for handover or arrival, covering interior shelves, empty cabinets and drawers, fixtures, floors, and detailed kitchen and bath cleaning."],
      buttons: [Q, bS, bM],
    },
    "01E_RES_DEEP": {
      bubbles: ["Deep Cleaning for homes goes beyond routine upkeep to tackle built-up grime, baseboards, door frames, light switches, detailed bathroom scrubbing, and tight corners."],
      buttons: [CMP, Q, bM],
    },
    "01F_POST_CONST": {
      bubbles: ["Removes fine dust on walls, ledges, and surfaces, addresses paint or plaster specks where safe, and cleans floors and surfaces so the space is ready to use or open."],
      buttons: [go("How long does it take?", "05B_DURATION"), Q, bM],
    },
    "01G_CAR": {
      bubbles: ["Covers routine tidy-up or intensive interior/exterior detailing and grime removal."],
      buttons: [CMP, Q, bM],
    },

    // ---- Get a quote & book
    [ID.TYPE]: {
      bubbles: ["Which type of cleaning do you need?"],
      buttons: [
        "Residential Cleaning",
        "Car Detailing",
        "Commercial Cleaning",
        "Carpet Cleaning",
        "Upholstery Cleaning",
        "Move-in / Move-out",
        "Post-Construction",
      ].map((label) => go(label, ID.SIZE, { record: "type" })),
    },
    [ID.SIZE]: {
      bubbles: ["Select the option that best matches your space or vehicle:"],
      buttons: (choices) => {
        const sizes =
          choices.type === "Residential Cleaning"
            ? SIZES.home
            : choices.type === "Car Detailing"
              ? SIZES.car
              : SIZES.other;
        return sizes.map((label) => go(label, ID.COND, { record: "size" }));
      },
    },
    [ID.COND]: {
      bubbles: ["What is the current condition?"],
      buttons: ["Standard Upkeep", "Heavy Buildup / Grime", "Post-Renovation Dust"].map(
        (label) => go(label, ID.TIME, { record: "cond" }),
      ),
    },
    [ID.TIME]: {
      bubbles: ["When would you like to book or check availability?"],
      buttons: ["ASAP / Today or Tomorrow", "This Week", "Just Checking Prices"].map(
        (label) => go(label, ID.DONE, { record: "time" }),
      ),
    },
    [ID.DONE]: {
      bubbles: ["Final pricing in US dollars (USD) is confirmed upfront by our team, based on size/vehicle, condition, and add-ons before work begins."],
      buttons: [go("Confirm & Continue", ID.CONFIRM), TEAM, bM],
    },
    [ID.CONFIRM]: {
      bubbles: (choices) => [
        `Here is your request summary — Service: ${choices.type ?? "Not selected"} · Size: ${choices.size ?? "Not selected"} · Condition: ${choices.cond ?? "Not selected"} · Timing: ${choices.time ?? "Not selected"}.`,
        "Our team will confirm your price (USD), availability, and booking details. Please mention this summary when you contact us.",
        contactLine,
      ],
      buttons: [
        ...contactButtons,
        go("Request an estimate", "", { href: FAQ_ESTIMATE_HREF }),
        bM,
      ],
    },

    // ---- Pricing, quotes & policies
    [ID.PRICING]: {
      bubbles: ["Choose a pricing or policy question below."],
      buttons: [
        go("How much does it cost?", "03A_COST"),
        go("Why Deep Clean costs more", "03B_WHY_DEEP"),
        go("How pricing is calculated", "03C_CALC"),
        go("Deposit or pay after?", "03D_PAY"),
        go("Recurring discounts?", "03E_RECUR"),
        go("Extra add-ons", "03F_ADDONS"),
        go("Spot check / 24h review", "03G_REVIEW"),
        bM,
      ],
    },
    "03A_COST": {
      bubbles: ["Rates are quoted in US dollars (USD) and depend on service type, space size or vehicle type, condition, and frequency. Our team confirms current prices—tap Speak with Our Team for a quote."],
      buttons: [TEAM, Q, bP, bM],
    },
    "03B_WHY_DEEP": {
      bubbles: ["Deep Cleaning takes more time and labor to scrub built-up grime, trim, edges, and detailed areas compared to routine upkeep on an already tidy home or vehicle."],
      buttons: [CMP, bP, bM],
    },
    "03C_CALC": {
      bubbles: ["Pricing depends on the job type and space layout or vehicle size. Our team confirms the exact quote in US dollars (USD) before work begins."],
      buttons: [TEAM, Q, bP, bM],
    },
    "03D_PAY": {
      bubbles: ["Payment and deposit details are confirmed by our team when you book. Tap Speak with Our Team and we will explain everything upfront."],
      buttons: [TEAM, bP, bM],
    },
    "03E_RECUR": {
      bubbles: ["Regular schedules (such as weekly, biweekly, or ongoing plans) may qualify for recurring rates—ask our team when requesting a quote."],
      buttons: [TEAM, bP, bM],
    },
    "03F_ADDONS": {
      bubbles: ["Inside oven or fridge, interior windows, balconies, carpets/sofas, heavy buildup, or extra detailing items count as add-ons with upfront scope confirmation."],
      buttons: [Q, bP, bM],
    },
    "03G_REVIEW": {
      bubbles: ["Let us know promptly (within 24 hours) with details of what was missed so we can review and address it."],
      buttons: [TEAM, bP, bM],
    },

    // ---- Supplies, safety, pets & access
    [ID.SAFETY]: {
      bubbles: ["Select a question below about supplies, safety, pets, or property access:"],
      buttons: [
        go("Do I provide supplies?", "04A_SUPPLIES"),
        go("Kids, pets & surfaces", "04B_KIDS_PETS"),
        go("Use my own products?", "04C_OWN_PROD"),
        go("Stay on-site / access", "04D_ACCESS"),
        go("Vetted team & damage", "04E_DAMAGE"),
        bM,
      ],
    },
    "04A_SUPPLIES": {
      bubbles: ["No. Our team brings the supplies and equipment needed for the job."],
      buttons: [go("Use my own products?", "04C_OWN_PROD"), bF, bM],
    },
    "04B_KIDS_PETS": {
      bubbles: ["Let us know in advance about children, pets, allergies, or sensitive surfaces (natural stone, wood, coated finishes, or car interiors) so we select appropriate products and precautions."],
      buttons: [Q, bF, bM],
    },
    "04C_OWN_PROD": {
      bubbles: ["Yes—tell us in advance if you want specific products used on a home surface or vehicle and note any safety instructions."],
      buttons: [bF, bM],
    },
    "04D_ACCESS": {
      bubbles: ["You do not have to stay the whole time as long as safe access and clear entry/lock-up instructions are arranged ahead of time."],
      buttons: [bF, bM],
    },
    "04E_DAMAGE": {
      bubbles: ["We aim for careful, trustworthy service on every visit; if anything is damaged or an issue comes up, report it right away so our team can review it with you."],
      buttons: [TEAM, bF, bM],
    },

    // ---- Booking, timing & coverage
    [ID.TIMING]: {
      bubbles: ["Select a question below about timing, duration, rescheduling, coverage, or hours:"],
      buttons: [
        go("How soon / weekends?", "05A_SOON"),
        go("How long does it take?", "05B_DURATION"),
        go("Reschedule or cancel?", "05C_RESCHED"),
        go("Do you cover my area?", "05D_AREA"),
        go("Working hours?", "05E_HOURS"),
        bM,
      ],
    },
    "05A_SOON": {
      bubbles: ["Availability, including same-day and weekend slots, is confirmed by our team. Tap Speak with Our Team to check what is open."],
      buttons: [TEAM, Q, bT, bM],
    },
    "05B_DURATION": {
      bubbles: ["Duration depends on service type, space size or vehicle type, number of rooms/bathrooms, and condition."],
      buttons: [bT, bM],
    },
    "05C_RESCHED": {
      bubbles: ["Rescheduling and cancellation details are confirmed by our team. Tap Speak with Our Team, and let us know as early as possible."],
      buttons: [TEAM, bT, bM],
    },
    "05D_AREA": {
      bubbles: [
        "We serve Denver and the Denver metro area. To confirm your exact address or neighborhood, tap Speak with Our Team, or check the service area on our home page.",
      ],
      buttons: [
        TEAM,
        go("See our service area", "", { href: FAQ_SERVICE_AREA_HREF }),
        Q,
        bT,
        bM,
      ],
    },
    "05E_HOURS": {
      bubbles: [
        businessHours
          ? `Our business hours are ${businessHours}.`
          : "Our team can confirm our business hours. Tap Speak with Our Team.",
      ],
      buttons: [Q, bT, bM],
    },

    // ---- Help choosing & human support
    [ID.HELP]: {
      bubbles: ["Select an option below for guidance on choosing a service or connecting with our team:"],
      buttons: [CMP, go("Very messy or overdue?", "06B_OVERDUE"), TEAM, bM],
    },
    [ID.COMPARE]: {
      bubbles: ["Choose Standard Cleaning for routine upkeep of an already tidy home or car; choose Deep Cleaning if it has been a while, has visible buildup/grime, or is your first professional clean."],
      buttons: [Q, bH, bM],
    },
    "06B_OVERDUE": {
      bubbles: ["No need to worry about embarrassment. Let us know roughly how messy or overdue the space or vehicle is so we can plan enough time and the right service level."],
      buttons: [Q, bH, bM],
    },
    [ID.HANDOFF]: {
      bubbles: [
        "Connect directly with our team for quotes, scheduling, or special requests.",
        ...(phone ? [`Phone: ${phone}`] : []),
        ...(email ? [`Email: ${email}`] : []),
      ],
      buttons: [...contactButtons, bM],
    },
  };

  return {
    rootId: ID.MAIN,
    scopeNote:
      "Standard and Deep Cleaning apply to car detailing and residential cleaning only.",
    nodes,
  };
}

/** Returns the bubbles and buttons of a node for the visitor's choices so far. */
export function resolveFaqNode(
  tree: DefaultFaqTree,
  id: string,
  choices: FaqChoices,
): { bubbles: string[]; buttons: FaqButton[] } {
  const node = tree.nodes[id] ?? tree.nodes[tree.rootId];
  return {
    bubbles: typeof node.bubbles === "function" ? node.bubbles(choices) : node.bubbles,
    buttons: typeof node.buttons === "function" ? node.buttons(choices) : node.buttons,
  };
}
