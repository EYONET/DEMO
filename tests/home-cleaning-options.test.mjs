import assert from "node:assert/strict";
import { test } from "node:test";
import {
  defaultHomeCleaningOptionsSettings,
  parseHomeCleaningOptionsForm,
  parseHomeCleaningOptionsSettings,
} from "../src/lib/home-cleaning-options.ts";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function toFormFields(settings, overrides = {}) {
  const fields = {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    intro: settings.intro,
    standard_label: settings.standard.label,
    standard_title: settings.standard.title,
    standard_body: settings.standard.body,
    standard_note: settings.standard.note,
    deep_label: settings.deep.label,
    deep_title: settings.deep.title,
    deep_body: settings.deep.body,
    deep_note: settings.deep.note,
    button_label: settings.buttonLabel,
    ...overrides,
  };
  return (name) => fields[name] ?? "";
}

test("defaults keep the approved copy and use the View details button", () => {
  assert.deepEqual(
    parseHomeCleaningOptionsSettings(clone(defaultHomeCleaningOptionsSettings)),
    defaultHomeCleaningOptionsSettings,
  );
  assert.equal(defaultHomeCleaningOptionsSettings.buttonLabel, "View details");
  assert.equal(defaultHomeCleaningOptionsSettings.standard.title, "A practical starting point");
  assert.equal(defaultHomeCleaningOptionsSettings.deep.title, "A more detailed clean");
});

test("form fields round-trip into the same settings", () => {
  const result = parseHomeCleaningOptionsForm(
    toFormFields(defaultHomeCleaningOptionsSettings),
  );
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultHomeCleaningOptionsSettings);
});

test("form parsing trims text and keeps edits", () => {
  const result = parseHomeCleaningOptionsForm(
    toFormFields(defaultHomeCleaningOptionsSettings, {
      button_label: "  Explore details  ",
      deep_title: "A thorough clean",
    }),
  );
  assert.equal(result.ok, true);
  assert.equal(result.data.buttonLabel, "Explore details");
  assert.equal(result.data.deep.title, "A thorough clean");
});

test("rejects blank and over-long fields with readable messages", () => {
  const blank = parseHomeCleaningOptionsForm(
    toFormFields(defaultHomeCleaningOptionsSettings, { standard_body: "  " }),
  );
  assert.equal(blank.ok, false);
  assert.match(blank.message, /Standard card text is required/);

  const long = parseHomeCleaningOptionsForm(
    toFormFields(defaultHomeCleaningOptionsSettings, { button_label: "x".repeat(41) }),
  );
  assert.equal(long.ok, false);
  assert.match(long.message, /button label must be 40 characters or fewer/i);
});

test("stored settings with unknown keys or missing fields are rejected", () => {
  const extra = clone(defaultHomeCleaningOptionsSettings);
  extra.standard.extra = "not allowed";
  assert.throws(
    () => parseHomeCleaningOptionsSettings(extra),
    /Stored homepage cleaning options settings are invalid/,
  );

  const missing = clone(defaultHomeCleaningOptionsSettings);
  delete missing.deep;
  assert.throws(() => parseHomeCleaningOptionsSettings(missing));
});
