import assert from "node:assert/strict";
import test from "node:test";
import {
  SERVICE_ABOUT_OPTIONS,
  defaultServiceAboutSettings,
  isServiceAboutSlug,
  parseServiceAboutForm,
  parseServiceAboutSettings,
  serviceAboutKey,
  splitAboutParagraphs,
} from "../src/lib/service-about.ts";

const field = (values) => (name) => values[name] ?? "";

test("every service has default text that passes validation", () => {
  for (const { slug } of SERVICE_ABOUT_OPTIONS) {
    assert.doesNotThrow(() => parseServiceAboutSettings(defaultServiceAboutSettings[slug]));
    assert.equal(serviceAboutKey(slug), `service_about_${slug}`);
  }
  assert.equal(isServiceAboutSlug("move-in-move-out-cleaning"), false);
});

test("the form accepts valid text and trims it", () => {
  const result = parseServiceAboutForm(
    field({
      slug: "carpet-cleaning",
      eyebrow: " About this service ",
      heading_lead: "Lead",
      heading_accent: "",
      body: "One.\n\nTwo.",
      button_label: "Go",
    }),
  );
  assert.equal(result.ok, true);
  assert.equal(result.data.eyebrow, "About this service");
});

test("the form rejects a bad slug and missing text", () => {
  assert.equal(parseServiceAboutForm(field({ slug: "nope" })).ok, false);
  assert.equal(
    parseServiceAboutForm(field({ slug: "carpet-cleaning", eyebrow: "x", heading_lead: "y", body: "", button_label: "z" })).ok,
    false,
  );
});

test("paragraphs split on blank lines", () => {
  assert.deepEqual(splitAboutParagraphs("A\r\n\r\nB\n\n\nC"), ["A", "B", "C"]);
});
