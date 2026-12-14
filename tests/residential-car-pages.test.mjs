import assert from "node:assert/strict";
import test from "node:test";
import {
  defaultCarDetailingPageSettings as car,
  parseCarDetailingPageForm,
  parseCarDetailingPageSettings,
} from "../src/lib/car-detailing-page.ts";
import {
  defaultResidentialPageSettings as res,
  parseResidentialPageForm,
  parseResidentialPageSettings,
} from "../src/lib/residential-page.ts";

const toStored = (value) => JSON.parse(JSON.stringify(value));

function residentialFields(overrides = {}) {
  const f = {
    hero_eyebrow: res.hero.eyebrow, hero_heading_lead: res.hero.headingLead,
    hero_heading_accent: res.hero.headingAccent, hero_intro: res.hero.intro,
    hero_primary_button_label: res.hero.primaryButtonLabel,
    hero_secondary_button_label: res.hero.secondaryButtonLabel,
    apartments_eyebrow: res.apartments.eyebrow, apartments_heading_lead: res.apartments.headingLead,
    apartments_heading_accent: res.apartments.headingAccent, apartments_intro: res.apartments.intro,
    apartments_link_label: res.apartments.linkLabel,
  };
  res.apartments.cards.forEach((c, i) => {
    f[`apartment_${i + 1}_title`] = c.title;
    f[`apartment_${i + 1}_description`] = c.description;
  });
  return (name) => ({ ...f, ...overrides })[name] ?? "";
}

function carFields(overrides = {}) {
  const f = {
    hero_eyebrow: car.hero.eyebrow, hero_heading_lead: car.hero.headingLead,
    hero_heading_accent: car.hero.headingAccent, hero_heading_small: car.hero.headingSmall,
    hero_intro: car.hero.intro, hero_button_label: car.hero.buttonLabel,
  };
  return (name) => ({ ...f, ...overrides })[name] ?? "";
}

test("Residential: defaults are valid with three apartment cards", () => {
  const parsed = parseResidentialPageSettings(toStored(res));
  assert.equal(parsed.apartments.cards.length, 3);
  assert.equal(parseResidentialPageForm(residentialFields()).ok, true);
});

test("Residential: the second heading lines may be empty, required text may not", () => {
  const ok = parseResidentialPageForm(
    residentialFields({ hero_heading_accent: "", apartments_heading_accent: "" }),
  );
  assert.equal(ok.ok, true);
  assert.equal(parseResidentialPageForm(residentialFields({ hero_intro: "" })).ok, false);
  assert.equal(parseResidentialPageForm(residentialFields({ apartment_2_title: " " })).ok, false);
  assert.equal(parseResidentialPageForm(residentialFields({ apartments_link_label: "" })).ok, false);
});

test("Residential: wrong card count or extra fields in stored content are rejected", () => {
  const few = toStored(res); few.apartments.cards.pop();
  assert.throws(() => parseResidentialPageSettings(few));
  const extra = toStored(res); extra.hero.extra = "x";
  assert.throws(() => parseResidentialPageSettings(extra));
  assert.throws(() => parseResidentialPageSettings(null));
});

test("Car Detailing: defaults valid, optional lines empty, required text enforced", () => {
  assert.equal(parseCarDetailingPageSettings(toStored(car)).hero.buttonLabel, "Explore the options");
  assert.equal(parseCarDetailingPageForm(carFields()).ok, true);
  assert.equal(
    parseCarDetailingPageForm(carFields({ hero_heading_small: "", hero_heading_accent: "" })).ok,
    true,
  );
  assert.equal(parseCarDetailingPageForm(carFields({ hero_intro: "" })).ok, false);
  assert.equal(parseCarDetailingPageForm(carFields({ hero_button_label: "" })).ok, false);
  const extra = toStored(car); extra.hero.extra = "x";
  assert.throws(() => parseCarDetailingPageSettings(extra));
});
