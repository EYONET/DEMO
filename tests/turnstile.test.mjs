import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkInquiryProtection,
  verifyTurnstileToken,
} from "../src/lib/turnstile.ts";

const config = {
  secretKey: "1x0000000000000000000000000000000AA",
  hostnames: "localhost, example.com",
  nodeEnv: "test",
};

function mockedFetch(payload) {
  return async (url, init) => {
    assert.equal(
      url,
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    );
    assert.equal(init.method, "POST");
    const body = new URLSearchParams(init.body);
    assert.equal(body.get("secret"), config.secretKey);
    assert.equal(body.get("response"), "valid-token");
    assert.ok(init.signal instanceof AbortSignal);
    return {
      ok: true,
      json: async () => payload,
    };
  };
}

test("accepts a valid token with the expected action and allowed hostname", async () => {
  assert.equal(
    await verifyTurnstileToken("valid-token", {
      ...config,
      fetcher: mockedFetch({
        success: true,
        action: "inquiry",
        hostname: "example.com",
      }),
    }),
    true,
  );
});

test("rejects missing and oversized tokens without contacting Cloudflare", async () => {
  let fetchCalls = 0;
  const fetcher = async () => {
    fetchCalls += 1;
    throw new Error("unexpected verification request");
  };

  assert.equal(
    await verifyTurnstileToken("", { ...config, fetcher }),
    false,
  );
  assert.equal(
    await verifyTurnstileToken("x".repeat(2049), { ...config, fetcher }),
    false,
  );
  assert.equal(fetchCalls, 0);
});

test("rejects an invalid or expired token", async () => {
  assert.equal(
    await verifyTurnstileToken("valid-token", {
      ...config,
      fetcher: mockedFetch({ success: false }),
    }),
    false,
  );
});

test("rejects a token verified for a different action", async () => {
  assert.equal(
    await verifyTurnstileToken("valid-token", {
      ...config,
      fetcher: mockedFetch({
        success: true,
        action: "login",
        hostname: "example.com",
      }),
    }),
    false,
  );
});

test("rejects a token verified for a hostname outside the allowlist", async () => {
  assert.equal(
    await verifyTurnstileToken("valid-token", {
      ...config,
      fetcher: mockedFetch({
        success: true,
        action: "inquiry",
        hostname: "untrusted.example",
      }),
    }),
    false,
  );
});

test("fails closed when the verification service is unavailable", async () => {
  assert.equal(
    await verifyTurnstileToken("valid-token", {
      ...config,
      fetcher: async () => {
        throw new Error("service unavailable");
      },
    }),
    false,
  );
});

test("rejects production host allowlists containing local hostnames", async () => {
  let fetchCalls = 0;
  assert.equal(
    await verifyTurnstileToken("valid-token", {
      ...config,
      hostnames: "example.com,localhost",
      nodeEnv: "production",
      fetcher: async () => {
        fetchCalls += 1;
        throw new Error("unexpected verification request");
      },
    }),
    false,
  );
  assert.equal(fetchCalls, 0);
});

test("rejects Cloudflare's published test secret in production", async () => {
  let fetchCalls = 0;
  assert.equal(
    await verifyTurnstileToken("valid-token", {
      ...config,
      nodeEnv: "production",
      hostnames: "example.com",
      fetcher: async () => {
        fetchCalls += 1;
        throw new Error("unexpected verification request");
      },
    }),
    false,
  );
  assert.equal(fetchCalls, 0);
});

test("keeps honeypot rejection after CAPTCHA verification", async () => {
  const formData = new FormData();
  formData.set("website", "bot-filled-value");
  let verificationCalls = 0;

  assert.equal(
    await checkInquiryProtection(formData, async () => {
      verificationCalls += 1;
      return true;
    }),
    "honeypot",
  );
  assert.equal(verificationCalls, 1);
});
