import assert from "node:assert/strict";
import test from "node:test";
import {
  defaultCarDetailingChecklistSettings,
  parseCarDetailingChecklistForm,
  parseCarDetailingChecklistSettings,
  splitChecklistParagraphs,
} from "../src/lib/car-detailing-checklist.ts";

const base = {
  enabled: "on",
  eyebrow: "Car detailing",
  heading: "Checklist",
  intro: "One.\n\nTwo.",
  standard_label: "Standard",
  deep_label: "Deep",
  note: "",
  checklist_groups: JSON.stringify([
    { title: "Exterior", items: [{ label: "Hand wash", standard: true, deep: true }] },
  ]),
};
const field = (values) => (name) => values[name] ?? "";

test("the default is hidden and valid", () => {
  assert.doesNotThrow(() => parseCarDetailingChecklistSettings(defaultCarDetailingChecklistSettings));
  assert.equal(defaultCarDetailingChecklistSettings.enabled, false);
});

test("a filled form is accepted", () => {
  const result = parseCarDetailingChecklistForm(field(base));
  assert.equal(result.ok, true);
  assert.equal(result.data.groups[0].items[0].label, "Hand wash");
});

test("an enabled section needs at least one group; a hidden one does not", () => {
  const empty = { ...base, checklist_groups: "[]" };
  assert.equal(parseCarDetailingChecklistForm(field(empty)).ok, false);
  assert.equal(parseCarDetailingChecklistForm(field({ ...empty, enabled: "" })).ok, true);
});

test("bad JSON and empty names are rejected", () => {
  assert.equal(parseCarDetailingChecklistForm(field({ ...base, checklist_groups: "nope" })).ok, false);
  const blank = JSON.stringify([{ title: "A", items: [{ label: "", standard: true, deep: true }] }]);
  assert.equal(parseCarDetailingChecklistForm(field({ ...base, checklist_groups: blank })).ok, false);
});

test("paragraphs split on blank lines", () => {
  assert.deepEqual(splitChecklistParagraphs("A\r\n\r\nB"), ["A", "B"]);
});
