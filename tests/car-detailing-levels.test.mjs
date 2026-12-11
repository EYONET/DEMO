import assert from "node:assert/strict";
import { test } from "node:test";
import {
  defaultCarDetailingLevelsSettings,
  parseCarDetailingLevelsForm,
  parseCarDetailingLevelsSettings,
} from "../src/lib/car-detailing-levels.ts";

function fields(s, overrides = {}) {
  const map = {
    eyebrow: s.eyebrow,
    heading_lead: s.headingLead,
    heading_accent: s.headingAccent,
    intro: s.intro,
    standard_label: s.standard.label,
    standard_title: s.standard.title,
    standard_heading: s.standard.heading,
    standard_body: s.standard.body,
    deep_label: s.deep.label,
    deep_title: s.deep.title,
    deep_heading: s.deep.heading,
    deep_body: s.deep.body,
    note: s.note,
    ...overrides,
  };
  return (name) => map[name] ?? "";
}

test("defaults validate and round-trip through the form", () => {
  const stored = JSON.parse(JSON.stringify(defaultCarDetailingLevelsSettings));
  assert.deepEqual(parseCarDetailingLevelsSettings(stored), defaultCarDetailingLevelsSettings);
  const result = parseCarDetailingLevelsForm(fields(defaultCarDetailingLevelsSettings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultCarDetailingLevelsSettings);
});

test("the note can be emptied to hide it", () => {
  const result = parseCarDetailingLevelsForm(fields(defaultCarDetailingLevelsSettings, { note: "  " }));
  assert.equal(result.ok, true);
  assert.equal(result.data.note, "");
});

test("required text cannot be empty", () => {
  const result = parseCarDetailingLevelsForm(fields(defaultCarDetailingLevelsSettings, { deep_title: "" }));
  assert.equal(result.ok, false);
  assert.throws(() => parseCarDetailingLevelsSettings({ eyebrow: "x" }));
});
