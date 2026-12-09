import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FAQ_ESTIMATE_HREF,
  FAQ_SERVICE_AREA_HREF,
  buildDefaultFaqTree,
  resolveFaqNode,
} from "../src/lib/faq-default.ts";

const contact = {
  phone: "983-456-4745",
  email: "info@cleancrown.net",
  businessHours: "Monday through Saturday, 8:00 AM–5:00 PM",
};

const allChoices = [
  {},
  { type: "Residential Cleaning" },
  { type: "Car Detailing" },
  { type: "Carpet Cleaning" },
];

function walk(tree) {
  const reachable = new Set();
  const queue = [tree.rootId];
  while (queue.length) {
    const id = queue.pop();
    if (reachable.has(id)) continue;
    reachable.add(id);
    for (const choices of allChoices) {
      for (const button of resolveFaqNode(tree, id, choices).buttons) {
        if (button.target) queue.push(button.target);
      }
    }
  }
  return reachable;
}

test("every button points to an existing node and every node is reachable", () => {
  const tree = buildDefaultFaqTree(contact);
  const ids = Object.keys(tree.nodes);
  for (const id of ids) {
    for (const choices of allChoices) {
      const { bubbles, buttons } = resolveFaqNode(tree, id, choices);
      assert.ok(bubbles.length > 0, `${id} has bubbles`);
      assert.ok(buttons.length > 0, `${id} has buttons`);
      for (const button of buttons) {
        assert.ok(button.target || button.href, `${id}: ${button.label} goes somewhere`);
        if (button.target) assert.ok(tree.nodes[button.target], `${id} -> ${button.target}`);
      }
    }
  }
  assert.deepEqual([...walk(tree)].sort(), [...ids].sort());
});

test("every node has a way back to the main menu, except the first quote steps", () => {
  const tree = buildDefaultFaqTree(contact);
  const quoteSteps = new Set(["02A_TYPE", "02B_SIZE", "02C_COND", "02D_TIME"]);
  for (const [id, def] of Object.entries(tree.nodes)) {
    if (id === tree.rootId || quoteSteps.has(id)) continue;
    const buttons = typeof def.buttons === "function" ? def.buttons({}) : def.buttons;
    assert.ok(buttons.some((button) => button.target === "00_MAIN"), `${id} returns to main`);
  }
  // The chat adds its own "← Main questions" button to the quote steps.
});

test("size options depend on the chosen service", () => {
  const tree = buildDefaultFaqTree(contact);
  const labels = (type) => resolveFaqNode(tree, "02B_SIZE", { type }).buttons.map((b) => b.label);
  assert.deepEqual(labels("Residential Cleaning"), ["1–2 Rooms", "3–4 Rooms", "Villa / Large Home"]);
  assert.deepEqual(labels("Car Detailing"), ["Sedan / Hatch", "SUV / 4x4", "Van / Large Vehicle"]);
  assert.deepEqual(labels("Carpet Cleaning"), ["Small", "Medium", "Large"]);
});

test("the request summary uses the visitor's choices and the CMS contact details", () => {
  const tree = buildDefaultFaqTree(contact);
  const { bubbles, buttons } = resolveFaqNode(tree, "02F_CONFIRM", {
    type: "Car Detailing",
    size: "SUV / 4x4",
    cond: "Heavy Buildup / Grime",
    time: "This Week",
  });
  assert.match(bubbles[0], /Service: Car Detailing · Size: SUV \/ 4x4 · Condition: Heavy Buildup \/ Grime · Timing: This Week\./);
  assert.equal(bubbles[2], "Call 983-456-4745 or email info@cleancrown.net.");
  assert.equal(buttons[0].href, "tel:9834564745");
  assert.equal(buttons[1].href, "mailto:info@cleancrown.net");
  assert.ok(buttons.some((b) => b.href === FAQ_ESTIMATE_HREF));
});

test("handles missing contact details without broken buttons", () => {
  const tree = buildDefaultFaqTree({ phone: null, email: null, businessHours: null });
  const handoff = resolveFaqNode(tree, "06C_HANDOFF", {});
  assert.equal(handoff.bubbles.length, 1);
  assert.deepEqual(handoff.buttons.map((b) => b.label), ["← Main questions"]);
  assert.match(resolveFaqNode(tree, "05E_HOURS", {}).bubbles[0], /Speak with Our Team/);
  assert.equal(resolveFaqNode(tree, "02F_CONFIRM", {}).bubbles[2], "Tap Speak with Our Team to reach us.");
});

test("working hours come from the CMS and the area answer links to the service area", () => {
  const tree = buildDefaultFaqTree(contact);
  assert.equal(
    resolveFaqNode(tree, "05E_HOURS", {}).bubbles[0],
    "Our business hours are Monday through Saturday, 8:00 AM–5:00 PM.",
  );
  const area = resolveFaqNode(tree, "05D_AREA", {});
  assert.match(area.bubbles[0], /Denver and the Denver metro area/);
  assert.ok(area.buttons.some((b) => b.href === FAQ_SERVICE_AREA_HREF));
});
