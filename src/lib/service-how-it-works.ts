import { z } from "zod";

/** `site_settings.key` that stores the shared service-page "How it works" content. */
export const SERVICE_HOW_IT_WORKS_KEY = "service_how_it_works";

/** The seven service pages that show the shared section. */
export const SERVICE_PAGE_OPTIONS = [
  { slug: "residential-deep-cleaning", label: "Residential Deep Cleaning" },
  { slug: "move-in-move-out-cleaning", label: "Move-In / Move-Out Cleaning" },
  { slug: "commercial-cleaning", label: "Commercial Cleaning" },
  { slug: "carpet-cleaning", label: "Carpet Cleaning" },
  { slug: "upholstery-cleaning", label: "Upholstery Cleaning" },
  { slug: "post-construction-cleaning", label: "Post-Construction Cleaning" },
  { slug: "car-detailing", label: "Car Detailing" },
] as const;

const serviceSlugs = SERVICE_PAGE_OPTIONS.map((option) => option.slug) as [
  string,
  ...string[],
];

export type HowItWorksStep = { title: string; body: string };

export type ServiceHowItWorksSettings = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  send: HowItWorksStep;
  discuss: HowItWorksStep;
  /** Optional step shown between Discuss and Confirm on selected services. */
  contract: HowItWorksStep;
  confirm: HowItWorksStep;
  /** Slugs of the services that show the optional contract step. */
  contractServices: string[];
};

/** Approved starting copy. The contract step is off for every service. */
export const defaultServiceHowItWorksSettings: ServiceHowItWorksSettings = {
  eyebrow: "How it works",
  headingLead: "From first inquiry",
  headingAccent: "to confirmed service.",
  send: {
    title: "Send an inquiry",
    body: "Share the cleaning service you are interested in and your location so the team can review your request.",
  },
  discuss: {
    title: "Discuss your needs",
    body: "A team member follows up with you to discuss your request and any details that need clarification.",
  },
  contract: {
    title: "Contract signing",
    body: "Once the scope is agreed, the team sends a service agreement for you to review and sign before work is arranged.",
  },
  confirm: {
    title: "Confirm service",
    body: "Crown confirms service and availability with you. Submitting an inquiry is not an appointment.",
  },
  contractServices: [],
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

function step(label: string) {
  return z
    .object({
      title: text(`The ${label} title`, 60),
      body: text(`The ${label} text`, 400),
    })
    .strict();
}

export const serviceHowItWorksSchema = z
  .object({
    eyebrow: text("The small heading", 80),
    headingLead: text("The heading (first line)", 80),
    headingAccent: text("The heading (highlighted line)", 80),
    send: step("first step"),
    discuss: step("second step"),
    contract: step("contract signing step"),
    confirm: step("last step"),
    contractServices: z.array(z.enum(serviceSlugs)).max(serviceSlugs.length),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseServiceHowItWorksSettings(
  value: unknown,
): ServiceHowItWorksSettings {
  const parsed = serviceHowItWorksSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored service How it works settings are invalid.", {
      cause: parsed.error,
    });
  }
  return {
    ...parsed.data,
    contractServices: [...new Set(parsed.data.contractServices)],
  };
}

export type ServiceHowItWorksFormResult =
  | { ok: true; data: ServiceHowItWorksSettings }
  | { ok: false; message: string };

/** Name of the form checkbox that turns the contract step on for a service. */
export function contractServiceFieldName(slug: string): string {
  return `contract_service_${slug}`;
}

/**
 * Turns the CMS form fields into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseServiceHowItWorksForm(
  get: (name: string) => string,
): ServiceHowItWorksFormResult {
  const parsed = serviceHowItWorksSchema.safeParse({
    eyebrow: get("eyebrow"),
    headingLead: get("heading_lead"),
    headingAccent: get("heading_accent"),
    send: { title: get("send_title"), body: get("send_body") },
    discuss: { title: get("discuss_title"), body: get("discuss_body") },
    contract: { title: get("contract_title"), body: get("contract_body") },
    confirm: { title: get("confirm_title"), body: get("confirm_body") },
    contractServices: SERVICE_PAGE_OPTIONS.filter(
      (option) => get(contractServiceFieldName(option.slug)) === "on",
    ).map((option) => option.slug),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ?? "Review the How it works fields.",
    };
  }
  return { ok: true, data: parsed.data };
}

export type ResolvedHowItWorksStep = HowItWorksStep & { key: string };

/** The steps one service page shows: 3 by default, 4 when the contract step is on. */
export function getHowItWorksSteps(
  settings: ServiceHowItWorksSettings,
  slug: string,
): ResolvedHowItWorksStep[] {
  const steps: ResolvedHowItWorksStep[] = [
    { key: "send", ...settings.send },
    { key: "discuss", ...settings.discuss },
  ];
  if (settings.contractServices.includes(slug)) {
    steps.push({ key: "contract", ...settings.contract });
  }
  steps.push({ key: "confirm", ...settings.confirm });
  return steps;
}
