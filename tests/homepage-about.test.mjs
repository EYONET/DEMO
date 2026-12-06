import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_HOMEPAGE_ABOUT_IMAGE_ALT,
  defaultHomepageAboutSettings,
  parseHomepageAboutSettings,
  splitAboutParagraphs,
} from "../src/lib/homepage-about.ts";

test("homepage about defaults to approved copy and illustrative stock image", () => {
  assert.equal(defaultHomepageAboutSettings.eyebrow, "About Crown");
  assert.equal(
    defaultHomepageAboutSettings.headline,
    "Cleaning that starts with a conversation.",
  );
  assert.equal(defaultHomepageAboutSettings.imagePath, null);
  assert.equal(
    defaultHomepageAboutSettings.imageAlt,
    DEFAULT_HOMEPAGE_ABOUT_IMAGE_ALT,
  );
  assert.equal(defaultHomepageAboutSettings.isProjectPhoto, false);
  assert.equal(splitAboutParagraphs(defaultHomepageAboutSettings.body).length, 2);
});

test("parses valid CMS about settings stored under homepage/about/", () => {
  const parsed = parseHomepageAboutSettings({
    eyebrow: "About Crown",
    headline: "Careful cleaning across Denver.",
    body: "First paragraph.\n\nSecond paragraph.",
    image_path: "homepage/about/123e4567-e89b-42d3-a456-426614174000.webp",
    image_alt: "Crown team preparing residential equipment",
    is_project_photo: true,
  });

  assert.deepEqual(parsed, {
    eyebrow: "About Crown",
    headline: "Careful cleaning across Denver.",
    body: "First paragraph.\n\nSecond paragraph.",
    imagePath: "homepage/about/123e4567-e89b-42d3-a456-426614174000.webp",
    imageAlt: "Crown team preparing residential equipment",
    isProjectPhoto: true,
  });
  assert.deepEqual(splitAboutParagraphs(parsed.body), [
    "First paragraph.",
    "Second paragraph.",
  ]);
});

test("rejects about image paths outside the CMS-managed about directory", () => {
  assert.throws(
    () =>
      parseHomepageAboutSettings({
        eyebrow: "About Crown",
        headline: "Careful cleaning across Denver.",
        body: "First paragraph.",
        image_path: "homepage/hero/123e4567-e89b-42d3-a456-426614174000.webp",
        image_alt: "A project photo",
        is_project_photo: false,
      }),
    /Stored homepage about settings are invalid/,
  );
});
