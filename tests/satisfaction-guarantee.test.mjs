import assert from "node:assert/strict";
import { test } from "node:test";
import {
  defaultSatisfactionGuaranteeSettings,
  parseSatisfactionGuaranteeForm,
  parseSatisfactionGuaranteeSettings,
} from "../src/lib/satisfaction-guarantee.ts";

function fields(settings, overrides = {}) {
  const map = {
    mark_text: settings.markText,
    eyebrow: settings.eyebrow,
    heading: settings.heading,
    body: settings.body,
    ...overrides,
  };
  return (name) => map[name] ?? "";
}

test("defaults validate and round-trip through the form", () => {
  assert.deepEqual(
    parseSatisfactionGuaranteeSettings(JSON.parse(JSON.stringify(defaultSatisfactionGuaranteeSettings))),
    defaultSatisfactionGuaranteeSettings,
  );
  const result = parseSatisfactionGuaranteeForm(fields(defaultSatisfactionGuaranteeSettings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultSatisfactionGuaranteeSettings);
});

test("the default text keeps the 48 hour promise", () => {
  assert.match(defaultSatisfactionGuaranteeSettings.body, /48 hours/);
  assert.equal(defaultSatisfactionGuaranteeSettings.markText, "100%");
});

test("empty or oversized fields are rejected", () => {
  assert.equal(parseSatisfactionGuaranteeForm(fields(defaultSatisfactionGuaranteeSettings, { heading: " " })).ok, false);
  assert.equal(parseSatisfactionGuaranteeForm(fields(defaultSatisfactionGuaranteeSettings, { mark_text: "100 percent" })).ok, false);
  assert.throws(() => parseSatisfactionGuaranteeSettings({ heading: "x" }));
});
