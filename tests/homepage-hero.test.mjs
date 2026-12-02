import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_HOMEPAGE_HERO_IMAGE_ALT,
  defaultHomepageHeroSettings,
  parseHomepageHeroSettings,
} from "../src/lib/homepage-hero.ts";

test("homepage hero defaults to the licensed illustrative image", () => {
  assert.deepEqual(defaultHomepageHeroSettings, {
    imagePath: null,
    imageAlt: DEFAULT_HOMEPAGE_HERO_IMAGE_ALT,
    isProjectPhoto: false,
  });
});

test("parses a CMS hero image stored under the approved hero path", () => {
  assert.deepEqual(
    parseHomepageHeroSettings({
      image_path: "homepage/hero/123e4567-e89b-42d3-a456-426614174000.webp",
      image_alt: "A Crown team member cleaning a vehicle",
      is_project_photo: true,
    }),
    {
      imagePath: "homepage/hero/123e4567-e89b-42d3-a456-426614174000.webp",
      imageAlt: "A Crown team member cleaning a vehicle",
      isProjectPhoto: true,
    },
  );
});

test("rejects hero paths outside the CMS-managed hero directory", () => {
  assert.throws(
    () =>
      parseHomepageHeroSettings({
        image_path: "homepage/gallery/123e4567-e89b-42d3-a456-426614174000.webp",
        image_alt: "A project photo",
        is_project_photo: false,
      }),
    /Stored homepage hero settings are invalid/,
  );
});
