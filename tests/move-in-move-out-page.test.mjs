import assert from "node:assert/strict";
import test from "node:test";
import {
  defaultMoveInMoveOutPageSettings as d,
  parseMoveInMoveOutPageForm,
  parseMoveInMoveOutPageSettings,
  splitMoveParagraphs,
} from "../src/lib/move-in-move-out-page.ts";

const toStored = (value) => JSON.parse(JSON.stringify(value));

function fields(overrides = {}) {
  const f = {
    hero_eyebrow: d.hero.eyebrow, hero_heading_lead: d.hero.headingLead,
    hero_heading_accent: d.hero.headingAccent, hero_heading_small: d.hero.headingSmall,
    hero_intro: d.hero.intro, hero_button_label: d.hero.buttonLabel,
    options_eyebrow: d.options.eyebrow, options_heading_lead: d.options.headingLead,
    options_heading_accent: d.options.headingAccent, options_intro: d.options.intro,
    reasons_eyebrow: d.reasons.eyebrow, reasons_heading_lead: d.reasons.headingLead,
    reasons_heading_accent: d.reasons.headingAccent, reasons_intro: d.reasons.intro,
    about_eyebrow: d.about.eyebrow, about_heading_lead: d.about.headingLead,
    about_heading_accent: d.about.headingAccent, about_body: d.about.body,
    about_button_label: d.about.buttonLabel,
  };
  d.options.cards.forEach((c, i) => {
    f[`option_${i + 1}_label`] = c.label; f[`option_${i + 1}_title`] = c.title;
    f[`option_${i + 1}_body`] = c.body; f[`option_${i + 1}_link_label`] = c.linkLabel;
  });
  d.reasons.cards.forEach((c, i) => {
    f[`reason_${i + 1}_title`] = c.title; f[`reason_${i + 1}_body`] = c.body;
  });
  return (name) => ({ ...f, ...overrides })[name] ?? "";
}

test("default content is valid and has 2 option cards and 3 reason cards", () => {
  const parsed = parseMoveInMoveOutPageSettings(toStored(d));
  assert.equal(parsed.options.cards.length, 2);
  assert.equal(parsed.reasons.cards.length, 3);
  assert.equal(splitMoveParagraphs(d.about.body).length, 2);
});

test("the form accepts the defaults and optional lines may be empty", () => {
  assert.equal(parseMoveInMoveOutPageForm(fields()).ok, true);
  const ok = parseMoveInMoveOutPageForm(
    fields({ hero_heading_small: "", options_heading_accent: "", about_heading_accent: "" }),
  );
  assert.equal(ok.ok, true);
  assert.equal(ok.data.hero.headingSmall, "");
});

test("the form rejects missing required text", () => {
  assert.equal(parseMoveInMoveOutPageForm(fields({ hero_intro: "" })).ok, false);
  assert.equal(parseMoveInMoveOutPageForm(fields({ option_2_title: " " })).ok, false);
  assert.equal(parseMoveInMoveOutPageForm(fields({ reason_3_body: "" })).ok, false);
  assert.equal(parseMoveInMoveOutPageForm(fields({ about_body: "" })).ok, false);
});

test("stored content with the wrong number of cards or extra fields is rejected", () => {
  const few = toStored(d); few.reasons.cards.pop();
  assert.throws(() => parseMoveInMoveOutPageSettings(few));
  const extra = toStored(d); extra.hero.extra = "x";
  assert.throws(() => parseMoveInMoveOutPageSettings(extra));
  assert.throws(() => parseMoveInMoveOutPageSettings(null));
});
