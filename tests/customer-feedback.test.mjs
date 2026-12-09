import assert from "node:assert/strict";
import { test } from "node:test";
import {
  defaultCustomerFeedbackSettings,
  parseCustomerFeedbackForm,
  parseCustomerFeedbackSettings,
} from "../src/lib/customer-feedback.ts";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function toFormFields(settings, overrides = {}) {
  const fields = {
    widget_id: settings.widgetId,
    home_heading_lead: settings.homeHeadingLead,
    home_heading_accent: settings.homeHeadingAccent,
    home_button_label: settings.homeButtonLabel,
    page_eyebrow: settings.pageEyebrow,
    page_title_lead: settings.pageTitleLead,
    page_title_accent: settings.pageTitleAccent,
    page_intro: settings.pageIntro,
    ...overrides,
  };
  return (name) => fields[name] ?? "";
}

test("defaults have no widget and validate", () => {
  assert.equal(defaultCustomerFeedbackSettings.widgetId, "");
  assert.deepEqual(
    parseCustomerFeedbackSettings(clone(defaultCustomerFeedbackSettings)),
    defaultCustomerFeedbackSettings,
  );
});

test("form fields round-trip into the same settings", () => {
  const result = parseCustomerFeedbackForm(toFormFields(defaultCustomerFeedbackSettings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultCustomerFeedbackSettings);
});

test("accepts and trims a widget ID", () => {
  const result = parseCustomerFeedbackForm(
    toFormFields(defaultCustomerFeedbackSettings, {
      widget_id: "  3f2a9c1e-7b4d-4c1a-9e55-0a1b2c3d4e5f  ",
    }),
  );
  assert.equal(result.ok, true);
  assert.equal(result.data.widgetId, "3f2a9c1e-7b4d-4c1a-9e55-0a1b2c3d4e5f");
});

test("rejects pasted embed code instead of an ID", () => {
  const result = parseCustomerFeedbackForm(
    toFormFields(defaultCustomerFeedbackSettings, {
      widget_id: '<script src="https://example.com/x.js"></script>',
    }),
  );
  assert.equal(result.ok, false);
  assert.match(result.message, /only the widget ID/);
});

test("rejects blank and over-long text with readable messages", () => {
  const blank = parseCustomerFeedbackForm(
    toFormFields(defaultCustomerFeedbackSettings, { page_intro: "  " }),
  );
  assert.equal(blank.ok, false);
  assert.match(blank.message, /page introduction is required/i);

  const long = parseCustomerFeedbackForm(
    toFormFields(defaultCustomerFeedbackSettings, { home_button_label: "x".repeat(41) }),
  );
  assert.equal(long.ok, false);
  assert.match(long.message, /button label must be 40 characters or fewer/i);
});

test("stored settings with unknown keys are rejected", () => {
  const extra = clone(defaultCustomerFeedbackSettings);
  extra.extra = "not allowed";
  assert.throws(
    () => parseCustomerFeedbackSettings(extra),
    /Stored customer feedback settings are invalid/,
  );
});
