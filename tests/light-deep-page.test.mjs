import assert from "node:assert/strict";
import { test } from "node:test";
import {
  defaultLightDeepPageSettings,
  parseLightDeepPageForm,
  parseLightDeepPageSettings,
} from "../src/lib/light-deep-page.ts";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

// Builds the flat form fields the CMS submits from a settings object.
function toFormFields(settings, overrides = {}) {
  const fields = {
    hero_eyebrow: settings.hero.eyebrow,
    hero_title_lead: settings.hero.titleLead,
    hero_title_accent: settings.hero.titleAccent,
    hero_intro: settings.hero.intro,
    supplies_note: settings.suppliesNote,
    checklist_eyebrow: settings.checklist.eyebrow,
    checklist_heading: settings.checklist.heading,
    standard_label: settings.checklist.standardLabel,
    deep_label: settings.checklist.deepLabel,
    checklist_groups: JSON.stringify(settings.checklist.groups),
    addons_label: settings.addons.label,
    addon_items: JSON.stringify(settings.addons.items),
    vehicle_enabled: settings.vehicleNote.enabled ? "on" : "",
    vehicle_eyebrow: settings.vehicleNote.eyebrow,
    vehicle_heading: settings.vehicleNote.heading,
    vehicle_body: settings.vehicleNote.body,
    vehicle_button_label: settings.vehicleNote.buttonLabel,
    cta_text: settings.cta.text,
    cta_button_label: settings.cta.buttonLabel,
    ...overrides,
  };
  return (name) => fields[name] ?? "";
}

test("default settings match the approved page and validate", () => {
  const parsed = parseLightDeepPageSettings(clone(defaultLightDeepPageSettings));
  assert.deepEqual(parsed, defaultLightDeepPageSettings);

  const { groups } = defaultLightDeepPageSettings.checklist;
  assert.deepEqual(
    groups.map((group) => group.title),
    ["Bathroom area", "Dust all areas", "Kitchen area", "Clean inside of appliances"],
  );
  assert.equal(groups.reduce((sum, group) => sum + group.items.length, 0), 22);

  const deepOnly = groups
    .flatMap((group) => group.items)
    .filter((item) => !item.standard && item.deep)
    .map((item) => item.label);
  assert.deepEqual(deepOnly, [
    "Refrigerator",
    "Dishwasher",
    "Oven",
    "Clean windows and window sills",
    "Baseboards",
  ]);
  assert.deepEqual(defaultLightDeepPageSettings.addons.items, [
    "Laundry",
    "Patio sweeping",
    "Walls",
    "Garage cleaning",
    "Carpet cleaning",
  ]);
});

test("form fields round-trip into the same settings", () => {
  const result = parseLightDeepPageForm(toFormFields(defaultLightDeepPageSettings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultLightDeepPageSettings);
});

test("form parsing trims text and reflects edits, reordering and unticked boxes", () => {
  const edited = clone(defaultLightDeepPageSettings);
  edited.hero.titleLead = "  Standard and Deep  ";
  edited.checklist.groups.reverse();
  edited.checklist.groups[0].items[0].standard = false;
  edited.addons.items = ["Fridge shelves"];

  const result = parseLightDeepPageForm(toFormFields(edited));
  assert.equal(result.ok, true);
  assert.equal(result.data.hero.titleLead, "Standard and Deep");
  assert.equal(result.data.checklist.groups[0].title, "Clean inside of appliances");
  assert.equal(result.data.checklist.groups[0].items[0].standard, false);
  assert.deepEqual(result.data.addons.items, ["Fridge shelves"]);
});

test("supplies note, add-ons and the car detailing note can be hidden", () => {
  const edited = clone(defaultLightDeepPageSettings);
  edited.suppliesNote = "";
  edited.addons.items = [];
  edited.vehicleNote.enabled = false;

  const result = parseLightDeepPageForm(toFormFields(edited));
  assert.equal(result.ok, true);
  assert.equal(result.data.suppliesNote, "");
  assert.deepEqual(result.data.addons.items, []);
  assert.equal(result.data.vehicleNote.enabled, false);
});

test("rejects blank required text with a readable message", () => {
  const result = parseLightDeepPageForm(
    toFormFields(defaultLightDeepPageSettings, { hero_intro: "   " }),
  );
  assert.equal(result.ok, false);
  assert.match(result.message, /introduction is required/i);
});

test("rejects empty groups, empty items and a checklist with no groups", () => {
  const emptyGroup = clone(defaultLightDeepPageSettings);
  emptyGroup.checklist.groups[0].items = [];
  assert.equal(parseLightDeepPageForm(toFormFields(emptyGroup)).ok, false);

  const blankItem = clone(defaultLightDeepPageSettings);
  blankItem.checklist.groups[0].items[0].label = " ";
  const blankResult = parseLightDeepPageForm(toFormFields(blankItem));
  assert.equal(blankResult.ok, false);
  assert.match(blankResult.message, /item name is required/i);

  const noGroups = clone(defaultLightDeepPageSettings);
  noGroups.checklist.groups = [];
  assert.equal(parseLightDeepPageForm(toFormFields(noGroups)).ok, false);
});

test("enforces checklist size limits", () => {
  const tooManyGroups = clone(defaultLightDeepPageSettings);
  tooManyGroups.checklist.groups = Array.from({ length: 13 }, (_, index) => ({
    title: `Group ${index}`,
    items: [{ label: "Item", standard: true, deep: true }],
  }));
  assert.equal(parseLightDeepPageForm(toFormFields(tooManyGroups)).ok, false);

  const tooManyItems = clone(defaultLightDeepPageSettings);
  tooManyItems.checklist.groups = Array.from({ length: 5 }, (_, groupIndex) => ({
    title: `Group ${groupIndex}`,
    items: Array.from({ length: 21 }, (_, itemIndex) => ({
      label: `Item ${itemIndex}`,
      standard: true,
      deep: true,
    })),
  }));
  const result = parseLightDeepPageForm(toFormFields(tooManyItems));
  assert.equal(result.ok, false);
  assert.match(result.message, /at most 100 items/);

  const tooManyAddons = clone(defaultLightDeepPageSettings);
  tooManyAddons.addons.items = Array.from({ length: 21 }, (_, index) => `Add-on ${index}`);
  assert.equal(parseLightDeepPageForm(toFormFields(tooManyAddons)).ok, false);
});

test("rejects malformed or missing checklist JSON", () => {
  const badJson = parseLightDeepPageForm(
    toFormFields(defaultLightDeepPageSettings, { checklist_groups: "{not json" }),
  );
  assert.equal(badJson.ok, false);
  assert.match(badJson.message, /could not be read/);

  const missing = parseLightDeepPageForm(
    toFormFields(defaultLightDeepPageSettings, { addon_items: "" }),
  );
  assert.equal(missing.ok, false);

  const wrongShape = parseLightDeepPageForm(
    toFormFields(defaultLightDeepPageSettings, { checklist_groups: '"text"' }),
  );
  assert.equal(wrongShape.ok, false);
});

test("stored settings with unknown keys are rejected", () => {
  const stored = clone(defaultLightDeepPageSettings);
  stored.hero.extra = "not allowed";
  assert.throws(
    () => parseLightDeepPageSettings(stored),
    /Stored Standard and Deep Cleaning page settings are invalid/,
  );
});
