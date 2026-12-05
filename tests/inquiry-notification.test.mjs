import assert from "node:assert/strict";
import { test } from "node:test";
import { sendInquiryNotification } from "../src/lib/inquiry-notification.ts";

const inquiry = {
  createdAt: "2026-12-05T07:00:00.000Z",
  customerName: "Jordan Example",
  serviceName: "Carpet Cleaning",
  postalCode: "80014",
};

const config = {
  apiKey: "re_test_key",
  from: "Crown Cleaning <onboarding@resend.dev>",
  to: "staff@example.invalid, manager@example.invalid",
  siteUrl: "https://crown.example",
};

function savedOutcome(overrides = {}) {
  return {
    status: "saved",
    inquiry: { ...inquiry, ...overrides },
  };
}

function captureLogger() {
  const calls = [];
  return {
    calls,
    warn: console.warn,
    error: console.error,
    restore() {
      console.warn = this.warn;
      console.error = this.error;
    },
    install() {
      console.warn = (...args) => calls.push(["warn", ...args]);
      console.error = (...args) => calls.push(["error", ...args]);
    },
  };
}

test("sends a short HTML and text notice with a fixed subject", async () => {
  let request;
  const result = await sendInquiryNotification(
    savedOutcome({
      message: "Jordan's private message",
      phone: "555-0100",
      email: "customer@example.invalid",
    }),
    {
      ...config,
      from: "Crown\r\nTeam <onboarding@resend.dev>",
      to: "staff@example.invalid,\r\nmanager@example.invalid",
      fetcher: async (url, init) => {
        request = { url, init, body: JSON.parse(init.body) };
        return { ok: true };
      },
    },
  );

  assert.equal(result, "sent");
  assert.equal(request.url, "https://api.resend.com/emails");
  assert.equal(request.init.method, "POST");
  assert.equal(request.init.headers.Authorization, "Bearer re_test_key");
  assert.equal(request.body.from, "Crown Team <onboarding@resend.dev>");
  assert.deepEqual(request.body.to, [
    "staff@example.invalid",
    "manager@example.invalid",
  ]);
  assert.equal(request.body.subject, "New website inquiry");
  assert.match(request.body.html, /Carpet Cleaning/);
  assert.match(request.body.text, /ZIP: 80014/);
  assert.match(
    request.body.text,
    /https:\/\/crown\.example\/admin/,
  );
  assert.doesNotMatch(
    request.body.html + request.body.text,
    /Jordan's private message|555-0100|customer@example\.invalid/,
  );
});

test("logs only a generic failure when Resend returns an error", async () => {
  const logger = captureLogger();
  logger.install();
  let bodyRead = false;
  try {
    const result = await sendInquiryNotification(savedOutcome(), {
      ...config,
      fetcher: async () => ({
        ok: false,
        json: async () => {
          bodyRead = true;
          return { message: "private provider detail" };
        },
      }),
    });

    assert.equal(result, "failed");
    assert.equal(bodyRead, false);
    assert.deepEqual(logger.calls, [["error", "Inquiry notification failed."]]);
  } finally {
    logger.restore();
  }
});

test("aborts a timed-out Resend request and logs generically", async () => {
  const logger = captureLogger();
  logger.install();
  try {
    const result = await sendInquiryNotification(savedOutcome(), {
      ...config,
      timeoutMs: 5,
      fetcher: async (_url, init) =>
        new Promise((_resolve, reject) => {
          init.signal.addEventListener(
            "abort",
            () => reject(new Error("request aborted")),
            { once: true },
          );
        }),
    });

    assert.equal(result, "failed");
    assert.deepEqual(logger.calls, [["error", "Inquiry notification failed."]]);
  } finally {
    logger.restore();
  }
});

test("skips unconfigured email while leaving the persisted inquiry successful", async () => {
  const logger = captureLogger();
  logger.install();
  let saved = false;
  let fetchCalls = 0;
  try {
    saved = true;
    const result = await sendInquiryNotification(savedOutcome(), {
      apiKey: null,
      from: null,
      to: null,
      siteUrl: null,
      fetcher: async () => {
        fetchCalls += 1;
        throw new Error("unexpected request");
      },
    });

    assert.equal(result, "skipped");
    assert.equal(saved, true);
    assert.equal(fetchCalls, 0);
    assert.deepEqual(logger.calls, [
      ["warn", "Inquiry notification skipped: email configuration is incomplete."],
    ]);
  } finally {
    logger.restore();
  }
});

test("does not send for honeypot, CAPTCHA, duplicate, or failed submissions", async () => {
  let fetchCalls = 0;
  for (const status of ["honeypot", "captcha", "duplicate", "failed"]) {
    assert.equal(
      await sendInquiryNotification({ status }, {
        ...config,
        fetcher: async () => {
          fetchCalls += 1;
          throw new Error("unexpected request");
        },
      }),
      "not-applicable",
    );
  }
  assert.equal(fetchCalls, 0);
});

test("escapes customer names before inserting them into HTML", async () => {
  let emailBody;
  await sendInquiryNotification(
    savedOutcome({ customerName: `<img src=x onerror="alert('x')">` }),
    {
      ...config,
      fetcher: async (_url, init) => {
        emailBody = JSON.parse(init.body);
        return { ok: true };
      },
    },
  );

  assert.match(emailBody.html, /&lt;img src=x onerror=&quot;alert\(&#39;x&#39;\)&quot;&gt;/);
  assert.doesNotMatch(emailBody.html, /<img src=x/);
});
