import assert from "node:assert/strict";
import test from "node:test";
import {
  PREMADE_SERVICE_SLUGS,
  isPremadeServiceSlug,
  pickAddedServices,
} from "../src/lib/premade-services.ts";

test("the seven premade slugs are recognised", () => {
  assert.equal(PREMADE_SERVICE_SLUGS.length, 7);
  assert.equal(isPremadeServiceSlug("car-detailing"), true);
  assert.equal(isPremadeServiceSlug("window-cleaning"), false);
});

test("only added services are kept, in order, with just slug and title", () => {
  const result = pickAddedServices([
    { slug: "carpet-cleaning", title: "Carpet Cleaning", extra: 1 },
    { slug: "window-cleaning", title: "Window Cleaning", extra: 2 },
    { slug: "pressure-washing", title: "Pressure Washing", extra: 3 },
  ]);
  assert.deepEqual(result, [
    { slug: "window-cleaning", title: "Window Cleaning" },
    { slug: "pressure-washing", title: "Pressure Washing" },
  ]);
});
