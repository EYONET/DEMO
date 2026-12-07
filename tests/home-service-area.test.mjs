import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildServiceAreaLabels,
  defaultHomeServiceAreaSettings,
  parseHomeServiceAreaForm,
  parseHomeServiceAreaSettings,
} from "../src/lib/home-service-area.ts";

function toFormFields(settings, overrides = {}) {
  const fields = {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    body: settings.body,
    primary_area: settings.primaryArea,
    zip_note: settings.zipNote,
    ...overrides,
  };
  return (name) => fields[name] ?? "";
}

test("defaults keep the approved copy and validate", () => {
  assert.deepEqual(
    parseHomeServiceAreaSettings(structuredClone(defaultHomeServiceAreaSettings)),
    defaultHomeServiceAreaSettings,
  );
  assert.equal(defaultHomeServiceAreaSettings.primaryArea, "Denver and the Metro Area, Colorado");
  assert.equal(defaultHomeServiceAreaSettings.zipNote, "ZIP code confirmation required");
});

test("form fields round-trip, trim text and allow hiding the optional parts", () => {
  const same = parseHomeServiceAreaForm(toFormFields(defaultHomeServiceAreaSettings));
  assert.equal(same.ok, true);
  assert.deepEqual(same.data, defaultHomeServiceAreaSettings);

  const edited = parseHomeServiceAreaForm(
    toFormFields(defaultHomeServiceAreaSettings, {
      heading_lead: "  Serving Colorado ",
      primary_area: "",
      zip_note: "   ",
    }),
  );
  assert.equal(edited.ok, true);
  assert.equal(edited.data.headingLead, "Serving Colorado");
  assert.equal(edited.data.primaryArea, "");
  assert.equal(edited.data.zipNote, "");
});

test("rejects blank required fields and over-long text", () => {
  const blank = parseHomeServiceAreaForm(
    toFormFields(defaultHomeServiceAreaSettings, { body: " " }),
  );
  assert.equal(blank.ok, false);
  assert.match(blank.message, /paragraph is required/i);

  const long = parseHomeServiceAreaForm(
    toFormFields(defaultHomeServiceAreaSettings, { zip_note: "x".repeat(121) }),
  );
  assert.equal(long.ok, false);
  assert.match(long.message, /ZIP code note must be 120 characters or fewer/);
});

test("stored settings with unknown keys are rejected", () => {
  const stored = { ...structuredClone(defaultHomeServiceAreaSettings), extra: "no" };
  assert.throws(
    () => parseHomeServiceAreaSettings(stored),
    /Stored homepage service area settings are invalid/,
  );
});

test("location chips: main area first, Aurora/Denver rows skipped, duplicates removed", () => {
  assert.deepEqual(
    buildServiceAreaLabels("Denver and the Metro Area, Colorado", [
      { city: "Aurora", state: "Colorado" },
      { city: "Denver", state: "Colorado" },
      { city: "Boulder", state: "Colorado" },
      { city: "boulder", state: "colorado" },
    ]),
    ["Denver and the Metro Area, Colorado", "Boulder, Colorado"],
  );
  assert.deepEqual(buildServiceAreaLabels("", [{ city: "Boulder", state: "Colorado" }]), [
    "Boulder, Colorado",
  ]);
  assert.deepEqual(buildServiceAreaLabels("  ", []), []);
});
