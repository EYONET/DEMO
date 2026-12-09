import { z } from "zod";

/** `site_settings.key` that stores the customer feedback settings. */
export const CUSTOMER_FEEDBACK_KEY = "customer_feedback";

/** Public address of the standalone customer feedback page. */
export const CUSTOMER_FEEDBACK_HREF = "/customer-feedback";

export type CustomerFeedbackSettings = {
  /** Featurable widget ID. Empty means no widget is connected yet. */
  widgetId: string;
  homeHeadingLead: string;
  homeHeadingAccent: string;
  homeButtonLabel: string;
  pageEyebrow: string;
  pageTitleLead: string;
  pageTitleAccent: string;
  pageIntro: string;
};

/** Approved copy. With no widget ID the site keeps showing its placeholders. */
export const defaultCustomerFeedbackSettings: CustomerFeedbackSettings = {
  widgetId: "",
  homeHeadingLead: "Reviews, when",
  homeHeadingAccent: "they’re ready.",
  homeButtonLabel: "View more reviews",
  pageEyebrow: "Customer feedback",
  pageTitleLead: "What our customers",
  pageTitleAccent: "have to say.",
  pageIntro: "Feedback from people who have used Crown Cleaning Solutions.",
};

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

const widgetIdSchema = z
  .string()
  .trim()
  .max(80, "The widget ID must be 80 characters or fewer.")
  .refine(
    (value) => value === "" || /^[A-Za-z0-9_-]{8,80}$/.test(value),
    "Paste only the widget ID (letters, numbers and dashes), not the whole embed code.",
  );

export const customerFeedbackSchema = z
  .object({
    widgetId: widgetIdSchema,
    homeHeadingLead: text("The homepage heading (first line)", 80),
    homeHeadingAccent: text("The homepage heading (highlighted line)", 80),
    homeButtonLabel: text("The homepage button label", 40),
    pageEyebrow: text("The page small heading", 80),
    pageTitleLead: text("The page title (first line)", 80),
    pageTitleAccent: text("The page title (highlighted line)", 80),
    pageIntro: text("The page introduction", 400),
  })
  .strict();

/** Validates stored content. Throws if it is invalid. */
export function parseCustomerFeedbackSettings(
  value: unknown,
): CustomerFeedbackSettings {
  const parsed = customerFeedbackSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored customer feedback settings are invalid.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export type CustomerFeedbackFormResult =
  | { ok: true; data: CustomerFeedbackSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form fields into validated settings.
 * `get` returns the string value of a form field ("" when missing).
 */
export function parseCustomerFeedbackForm(
  get: (name: string) => string,
): CustomerFeedbackFormResult {
  const parsed = customerFeedbackSchema.safeParse({
    widgetId: get("widget_id"),
    homeHeadingLead: get("home_heading_lead"),
    homeHeadingAccent: get("home_heading_accent"),
    homeButtonLabel: get("home_button_label"),
    pageEyebrow: get("page_eyebrow"),
    pageTitleLead: get("page_title_lead"),
    pageTitleAccent: get("page_title_accent"),
    pageIntro: get("page_intro"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        "Review the customer feedback fields.",
    };
  }
  return { ok: true, data: parsed.data };
}
