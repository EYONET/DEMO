import assert from "node:assert/strict";
import test from "node:test";
import {
  ABOUT_PAGE_HREF,
  defaultAboutPageSettings,
  parseAboutPageCopyForm,
  parseAboutPageSettings,
  splitAboutParagraphs,
} from "../src/lib/about-page.ts";

const toStored = (settings) => JSON.parse(JSON.stringify(settings));

test("the default About page content is valid and links to /about", () => {
  assert.equal(ABOUT_PAGE_HREF, "/about");
  const parsed = parseAboutPageSettings(toStored(defaultAboutPageSettings));
  assert.equal(parsed.main.imagePath, null);
  assert.equal(parsed.second.isProjectPhoto, false);
});

test("stored content with an unknown field or empty text is rejected", () => {
  const extra = toStored(defaultAboutPageSettings);
  extra.main.unknown = "x";
  assert.throws(() => parseAboutPageSettings(extra));
  const empty = toStored(defaultAboutPageSettings);
  empty.second.body = "  ";
  assert.throws(() => parseAboutPageSettings(empty));
  assert.throws(() => parseAboutPageSettings(null));
});

test("the highlighted heading line may be empty, the first line may not", () => {
  const fields = {
    eyebrow: "About",
    heading_lead: "Who we are",
    heading_accent: "",
    body: "Hello.",
  };
  const ok = parseAboutPageCopyForm((name) => fields[name] ?? "");
  assert.equal(ok.ok, true);
  assert.equal(ok.data.headingAccent, "");
  const bad = parseAboutPageCopyForm((name) =>
    name === "heading_lead" ? "" : (fields[name] ?? ""),
  );
  assert.equal(bad.ok, false);
});

test("paragraphs split on blank lines", () => {
  assert.deepEqual(splitAboutParagraphs("One.\n\n  Two.\r\n\r\nThree.\n"), [
    "One.",
    "Two.",
    "Three.",
  ]);
  assert.equal(splitAboutParagraphs(defaultAboutPageSettings.main.body).length, 3);
});
