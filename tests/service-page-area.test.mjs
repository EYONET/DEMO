import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildServiceAreaItems,
  defaultServicePageAreaSettings,
  parseServicePageAreaForm,
  parseServicePageAreaSettings,
} from "../src/lib/service-page-area.ts";

function fields(s, overrides = {}) {
  const map = {
    eyebrow: s.eyebrow,
    heading_lead: s.headingLead,
    heading_accent: s.headingAccent,
    body: s.body,
    button_label: s.buttonLabel,
    ...overrides,
  };
  return (name) => map[name] ?? "";
}

test("defaults validate and round-trip through the form", () => {
  const stored = JSON.parse(JSON.stringify(defaultServicePageAreaSettings));
  assert.deepEqual(parseServicePageAreaSettings(stored), defaultServicePageAreaSettings);
  const result = parseServicePageAreaForm(fields(defaultServicePageAreaSettings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultServicePageAreaSettings);
});

test("empty text is rejected", () => {
  assert.equal(parseServicePageAreaForm(fields(defaultServicePageAreaSettings, { body: " " })).ok, false);
  assert.throws(() => parseServicePageAreaSettings({ eyebrow: "x" }));
});

test("the list starts with the main area and skips Denver and Aurora rows", () => {
  const items = buildServiceAreaItems("Denver and the Metro Area, Colorado", [
    { city: "Denver", state: "Colorado", map_url: null },
    { city: "Aurora", state: "CO", map_url: null },
    { city: "Boulder and Aurora", state: "Colorado", map_url: "https://maps.example/b" },
  ]);
  assert.deepEqual(items, [
    { label: "Denver and the Metro Area, Colorado", mapUrl: null },
    { label: "Boulder and Aurora, Colorado", mapUrl: "https://maps.example/b" },
  ]);
});

test("an empty main area is hidden and duplicates are removed", () => {
  const items = buildServiceAreaItems("", [
    { city: "Boulder", state: "CO", map_url: null },
    { city: "boulder", state: "co", map_url: null },
  ]);
  assert.equal(items.length, 1);
  assert.equal(items[0].label, "Boulder, CO");
});
