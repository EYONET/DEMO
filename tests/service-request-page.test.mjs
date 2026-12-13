import assert from "node:assert/strict";
import test from "node:test";
import {
  SERVICE_REQUEST_PAGE_OPTIONS,
  defaultServiceRequestPageSettings,
  defaultServiceRequestImageSettings,
  isServiceRequestPageSlug,
  parseServiceRequestImageSettings,
  serviceRequestImageKey,
  parseServiceRequestPageForm,
  parseServiceRequestPageSettings,
  serviceRequestPageKey,
  splitDetailLines,
} from "../src/lib/service-request-page.ts";

const toStored = (value) => JSON.parse(JSON.stringify(value));

function formFor(slug, overrides = {}) {
  const s = defaultServiceRequestPageSettings[slug];
  const fields = {
    slug,
    hero_eyebrow: s.hero.eyebrow,
    hero_heading_lead: s.hero.headingLead,
    hero_heading_accent: s.hero.headingAccent,
    hero_heading_small: s.hero.headingSmall,
    hero_intro: s.hero.intro,
    hero_button_label: s.hero.buttonLabel,
    details_eyebrow: s.details.eyebrow,
    details_heading_lead: s.details.headingLead,
    details_heading_accent: s.details.headingAccent,
    details_intro: s.details.intro,
    details_items: s.details.items.join("\n"),
    details_note: s.details.note,
    ...overrides,
  };
  return (name) => fields[name] ?? "";
}

test("every page has valid default content and its own key", () => {
  assert.equal(SERVICE_REQUEST_PAGE_OPTIONS.length, 3);
  for (const { slug } of SERVICE_REQUEST_PAGE_OPTIONS) {
    assert.ok(isServiceRequestPageSlug(slug));
    const parsed = parseServiceRequestPageSettings(
      toStored(defaultServiceRequestPageSettings[slug]),
    );
    assert.equal(parsed.details.items.length, 4);
    assert.equal(serviceRequestPageKey(slug), `service_request_page_${slug}`);
  }
  assert.equal(isServiceRequestPageSlug("car-detailing"), false);
});

test("the form accepts the defaults and optional lines may be empty", () => {
  const ok = parseServiceRequestPageForm(
    formFor("carpet-cleaning", {
      hero_heading_small: "",
      details_note: "",
      details_heading_accent: "",
    }),
  );
  assert.equal(ok.ok, true);
  assert.equal(ok.slug, "carpet-cleaning");
  assert.equal(ok.data.hero.headingSmall, "");
  assert.equal(ok.data.details.note, "");
});

test("the form rejects an unknown service, no details, and too many details", () => {
  assert.equal(parseServiceRequestPageForm(formFor("carpet-cleaning", { slug: "car-detailing" })).ok, false);
  assert.equal(parseServiceRequestPageForm(formFor("carpet-cleaning", { details_items: " \n \n" })).ok, false);
  const nine = Array.from({ length: 9 }, (_, i) => `Item ${i + 1}`).join("\n");
  assert.equal(parseServiceRequestPageForm(formFor("carpet-cleaning", { details_items: nine })).ok, false);
  assert.equal(parseServiceRequestPageForm(formFor("carpet-cleaning", { hero_intro: "" })).ok, false);
});

test("hero image settings: defaults are valid, bad data is rejected", () => {
  for (const { slug } of SERVICE_REQUEST_PAGE_OPTIONS) {
    const stored = toStored(defaultServiceRequestImageSettings[slug]);
    assert.equal(parseServiceRequestImageSettings(stored).imagePath, null);
    assert.equal(serviceRequestImageKey(slug), `service_request_image_${slug}`);
  }
  const bad = toStored(defaultServiceRequestImageSettings["carpet-cleaning"]);
  bad.imageAlt = "  ";
  assert.throws(() => parseServiceRequestImageSettings(bad));
  assert.throws(() => parseServiceRequestImageSettings({ ...bad, imageAlt: "ok", extra: 1 }));
});

test("stored content with an unknown field is rejected; lines split cleanly", () => {
  const bad = toStored(defaultServiceRequestPageSettings["upholstery-cleaning"]);
  bad.hero.extra = "x";
  assert.throws(() => parseServiceRequestPageSettings(bad));
  assert.throws(() => parseServiceRequestPageSettings(null));
  assert.deepEqual(splitDetailLines("One\r\n\r\n  Two \nThree\n"), ["One", "Two", "Three"]);
});
