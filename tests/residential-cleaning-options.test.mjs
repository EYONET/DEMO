import assert from "node:assert/strict";
import { test } from "node:test";
import {
  defaultResidentialCleaningOptionsSettings,
  parseResidentialCleaningOptionsForm,
  parseResidentialCleaningOptionsSettings,
} from "../src/lib/residential-cleaning-options.ts";

function fields(s) {
  const map = {
    eyebrow: s.eyebrow,
    heading_lead: s.headingLead,
    heading_accent: s.headingAccent,
    intro: s.intro,
    standard_label: s.standard.label,
    standard_title: s.standard.title,
    standard_body: s.standard.body,
    standard_note: s.standard.note,
    deep_label: s.deep.label,
    deep_title: s.deep.title,
    deep_body: s.deep.body,
    deep_note: s.deep.note,
    button_label: s.buttonLabel,
  };
  return (name) => map[name] ?? "";
}

test("defaults validate and round-trip through the form", () => {
  const stored = JSON.parse(JSON.stringify(defaultResidentialCleaningOptionsSettings));
  assert.deepEqual(parseResidentialCleaningOptionsSettings(stored), defaultResidentialCleaningOptionsSettings);
  const result = parseResidentialCleaningOptionsForm(fields(defaultResidentialCleaningOptionsSettings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultResidentialCleaningOptionsSettings);
});

test("the residential text does not mention car detailing or vehicles", () => {
  const text = JSON.stringify(defaultResidentialCleaningOptionsSettings).toLowerCase();
  assert.doesNotMatch(text, /\bcar\b|vehicle/);
});

test("invalid content is rejected", () => {
  assert.throws(() => parseResidentialCleaningOptionsSettings({ eyebrow: "x" }));
});
