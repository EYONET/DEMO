const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const NOTIFICATION_TIMEOUT_MS = 5_000;

export type InquiryNotificationOutcome =
  | {
      status: "saved";
      inquiry: {
        createdAt: string;
        customerName: string;
        serviceName: string;
        postalCode: string;
      };
    }
  | { status: "honeypot" | "captcha" | "duplicate" | "failed" };

type NotificationOptions = {
  apiKey?: string | null;
  from?: string | null;
  to?: string | null;
  siteUrl?: string | null;
  fetcher?: typeof fetch;
  timeoutMs?: number;
};

type NotificationResult = "sent" | "skipped" | "failed" | "not-applicable";

function getConfigValue(
  override: string | null | undefined,
  environmentValue: string | undefined,
) {
  return override === undefined ? environmentValue?.trim() : override?.trim();
}

function stripHeaderLineBreaks(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function cleanText(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendInquiryNotification(
  outcome: InquiryNotificationOutcome,
  options: NotificationOptions = {},
): Promise<NotificationResult> {
  if (outcome.status !== "saved") {
    return "not-applicable";
  }

  const apiKey = getConfigValue(options.apiKey, process.env.RESEND_API_KEY);
  const from = getConfigValue(
    options.from,
    process.env.INQUIRY_EMAIL_FROM,
  );
  const to = getConfigValue(options.to, process.env.INQUIRY_EMAIL_TO);
  const siteUrl = getConfigValue(options.siteUrl, process.env.SITE_URL);
  const recipients = to
    ?.split(",")
    .map(stripHeaderLineBreaks)
    .filter(Boolean);

  let inquiryUrl: URL;
  try {
    if (!apiKey || !from || !recipients?.length || !siteUrl) {
      console.warn("Inquiry notification skipped: email configuration is incomplete.");
      return "skipped";
    }

    const baseUrl = new URL(siteUrl);
    if (baseUrl.protocol !== "https:" && baseUrl.protocol !== "http:") {
      console.warn("Inquiry notification skipped: email configuration is incomplete.");
      return "skipped";
    }

    inquiryUrl = new URL("/admin", baseUrl);
  } catch {
    console.warn("Inquiry notification skipped: email configuration is incomplete.");
    return "skipped";
  }

  const sender = stripHeaderLineBreaks(from);
  if (
    !sender ||
    recipients.length > 50 ||
    recipients.some((recipient) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient))
  ) {
    console.warn("Inquiry notification skipped: email configuration is incomplete.");
    return "skipped";
  }

  try {
    const { inquiry } = outcome;
    const customerName = cleanText(inquiry.customerName);
    const serviceName = cleanText(inquiry.serviceName);
    const postalCode = cleanText(inquiry.postalCode);
    const createdAt = new Date(inquiry.createdAt).toISOString();
    const escapedUrl = escapeHtml(inquiryUrl.toString());
    const html = [
      "<h1>New website inquiry</h1>",
      `<p><strong>Name:</strong> ${escapeHtml(customerName)}</p>`,
      `<p><strong>Service:</strong> ${escapeHtml(serviceName)}</p>`,
      `<p><strong>ZIP:</strong> ${escapeHtml(postalCode)}</p>`,
      `<p><strong>Received (UTC):</strong> ${escapeHtml(createdAt)}</p>`,
      `<p><a href="${escapedUrl}">Open inquiry in admin</a></p>`,
    ].join("");
    const text = [
      "New website inquiry",
      `Name: ${customerName}`,
      `Service: ${serviceName}`,
      `ZIP: ${postalCode}`,
      `Received (UTC): ${createdAt}`,
      `Open inquiry in admin: ${inquiryUrl.toString()}`,
    ].join("\n");

    const response = await (options.fetcher ?? fetch)(RESEND_EMAILS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: recipients,
        subject: "New website inquiry",
        html,
        text,
      }),
      signal: AbortSignal.timeout(
        options.timeoutMs ?? NOTIFICATION_TIMEOUT_MS,
      ),
    });

    if (!response.ok) {
      console.error("Inquiry notification failed.");
      return "failed";
    }

    return "sent";
  } catch {
    console.error("Inquiry notification failed.");
    return "failed";
  }
}
