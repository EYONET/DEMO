import assert from "node:assert/strict";
import test from "node:test";
import {
  defaultCommercialPageSettings as d,
  parseCommercialPageForm,
  parseCommercialPageSettings,
  splitCommercialLines,
} from "../src/lib/commercial-page.ts";

const toStored = (value) => JSON.parse(JSON.stringify(value));

function fields(overrides = {}) {
  const f = {
    hero_eyebrow: d.hero.eyebrow, hero_heading_lead: d.hero.headingLead,
    hero_heading_accent: d.hero.headingAccent, hero_heading_small: d.hero.headingSmall,
    hero_intro: d.hero.intro, hero_button_label: d.hero.buttonLabel,
    facilities_eyebrow: d.facilities.eyebrow, facilities_heading_lead: d.facilities.headingLead,
    facilities_heading_accent: d.facilities.headingAccent, facilities_intro: d.facilities.intro,
    facilities_items: d.facilities.items.join("\n"),
    scope_eyebrow: d.scope.eyebrow, scope_heading_lead: d.scope.headingLead,
    scope_heading_accent: d.scope.headingAccent, scope_intro: d.scope.intro,
  };
  d.scope.cards.forEach((c, i) => {
    f[`area_${i + 1}_title`] = c.title;
    f[`area_${i + 1}_tasks`] = c.tasks.join("\n");
  });
  return (name) => ({ ...f, ...overrides })[name] ?? "";
}

test("default content is valid: 6 facilities and 4 checklist cards", () => {
  const parsed = parseCommercialPageSettings(toStored(d));
  assert.equal(parsed.facilities.items.length, 6);
  assert.equal(parsed.scope.cards.length, 4);
  assert.equal(parsed.scope.cards[0].tasks.length, 5);
});

test("the form accepts the defaults and optional lines may be empty", () => {
  const ok = parseCommercialPageForm(fields());
  assert.equal(ok.ok, true);
  assert.equal(ok.data.scope.cards[3].tasks.length, 4);
  const empty = parseCommercialPageForm(
    fields({ hero_heading_small: "", facilities_heading_accent: "", scope_heading_accent: "" }),
  );
  assert.equal(empty.ok, true);
});

test("the form rejects missing text, empty lists, and too many entries", () => {
  assert.equal(parseCommercialPageForm(fields({ hero_intro: "" })).ok, false);
  assert.equal(parseCommercialPageForm(fields({ facilities_items: " \n " })).ok, false);
  const thirteen = Array.from({ length: 13 }, (_, i) => `Type ${i + 1}`).join("\n");
  assert.equal(parseCommercialPageForm(fields({ facilities_items: thirteen })).ok, false);
  assert.equal(parseCommercialPageForm(fields({ area_2_tasks: "" })).ok, false);
  const eleven = Array.from({ length: 11 }, (_, i) => `Task ${i + 1}`).join("\n");
  assert.equal(parseCommercialPageForm(fields({ area_1_tasks: eleven })).ok, false);
  assert.equal(parseCommercialPageForm(fields({ area_3_title: "" })).ok, false);
});

test("stored content with the wrong number of cards or extra fields is rejected", () => {
  const few = toStored(d); few.scope.cards.pop();
  assert.throws(() => parseCommercialPageSettings(few));
  const extra = toStored(d); extra.hero.extra = "x";
  assert.throws(() => parseCommercialPageSettings(extra));
  assert.throws(() => parseCommercialPageSettings(null));
  assert.deepEqual(splitCommercialLines("A\r\n\r\n B \nC\n"), ["A", "B", "C"]);
});
