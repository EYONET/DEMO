const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const TURNSTILE_TEST_SECRET_KEY =
  "1x0000000000000000000000000000000AA";

type TurnstileVerificationOptions = {
  secretKey?: string;
  hostnames?: string;
  nodeEnv?: string;
  fetcher?: typeof fetch;
};

type InquiryTokenVerifier = (token: unknown) => Promise<boolean>;

function getAllowedHostnames(value: string) {
  return new Set(
    value
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean),
  );
}

export async function verifyTurnstileToken(
  token: unknown,
  options: TurnstileVerificationOptions = {},
): Promise<boolean> {
  if (
    typeof token !== "string" ||
    token.trim().length === 0 ||
    token.length > MAX_TURNSTILE_TOKEN_LENGTH
  ) {
    return false;
  }

  const secretKey = options.secretKey ?? process.env.TURNSTILE_SECRET_KEY;
  const hostnames = getAllowedHostnames(
    options.hostnames ?? process.env.TURNSTILE_HOSTNAMES ?? "",
  );
  const nodeEnv = options.nodeEnv ?? process.env.NODE_ENV;

  if (!secretKey || hostnames.size === 0) {
    return false;
  }

  if (
    nodeEnv === "production" &&
    (secretKey === TURNSTILE_TEST_SECRET_KEY ||
      hostnames.has("localhost") ||
      hostnames.has("127.0.0.1"))
  ) {
    return false;
  }

  const body = new URLSearchParams({
    secret: secretKey,
    response: token,
  });

  try {
    const response = await (options.fetcher ?? fetch)(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return false;
    }

    const result: unknown = await response.json();
    if (typeof result !== "object" || result === null) {
      return false;
    }

    const verification = result as Record<string, unknown>;
    return (
      verification.success === true &&
      verification.action === "inquiry" &&
      typeof verification.hostname === "string" &&
      hostnames.has(verification.hostname.trim().toLowerCase())
    );
  } catch {
    return false;
  }
}

export async function checkInquiryProtection(
  formData: FormData,
  verifyToken: InquiryTokenVerifier = verifyTurnstileToken,
): Promise<"honeypot" | "captcha" | "verified"> {
  if (!(await verifyToken(formData.get("turnstile_token")))) {
    return "captcha";
  }

  const website = formData.get("website");
  if (typeof website === "string" && website.trim()) {
    return "honeypot";
  }

  return "verified";
}
