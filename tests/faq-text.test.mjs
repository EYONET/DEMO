import assert from "node:assert/strict";
import test from "node:test";
import { buildDefaultFaqTree, resolveFaqNode } from "../src/lib/faq-default.ts";
import {
  applyFaqTextOverrides,
  defaultFaqTextSettings,
  listEditableFaqNodes,
  parseFaqTextForm,
  parseFaqTextSettings,
} from "../src/lib/faq-text.ts";

const contact = { phone: "555-0100", email: "a@b.co", businessHours: "9-5" };
const tree = buildDefaultFaqTree(contact);

/** A form that submits exactly the current default wording. */
function defaultForm(overrides = {}) {
  const values = { scope_note: tree.scopeNote };
  for (const node of listEditableFaqNodes(tree)) {
    values[`bubbles__${node.id}`] = node.bubbles.join("\n");
    for (const button of node.buttons) {
      if (button.editable) values[`button__${node.id}__${button.index}`] = button.label;
    }
  }
  Object.assign(values, overrides);
  return (name) => values[name] ?? "";
}

test("locked and dynamic nodes are not editable; record buttons are fixed", () => {
  const nodes = listEditableFaqNodes(tree);
  const ids = nodes.map((node) => node.id);
  assert.equal(ids.includes("02F_CONFIRM"), false);
  assert.equal(ids.includes("06C_HANDOFF"), false);
  assert.equal(ids.includes("05E_HOURS"), false);
  assert.equal(ids.includes("03A_COST"), true);
  const type = nodes.find((node) => node.id === "02A_TYPE");
  assert.ok(type.buttons.length > 0 && type.buttons.every((button) => !button.editable));
});

test("an unchanged form stores nothing", () => {
  const result = parseFaqTextForm(tree, defaultForm());
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultFaqTextSettings);
});

test("changed wording is stored and applied; other nodes keep the default", () => {
  const result = parseFaqTextForm(
    tree,
    defaultForm({
      "bubbles__03A_COST": "New cost answer.\nSecond line.",
      "button__00_MAIN__0": "Our services",
    }),
  );
  assert.equal(result.ok, true);
  assert.deepEqual(Object.keys(result.data.nodes).sort(), ["00_MAIN", "03A_COST"]);
  const applied = applyFaqTextOverrides(tree, parseFaqTextSettings(result.data));
  assert.deepEqual(resolveFaqNode(applied, "03A_COST", {}).bubbles, ["New cost answer.", "Second line."]);
  assert.equal(resolveFaqNode(applied, "00_MAIN", {}).buttons[0].label, "Our services");
  assert.equal(resolveFaqNode(applied, "00_MAIN", {}).buttons[0].target, "01_SERVICES");
  assert.deepEqual(resolveFaqNode(applied, "03B_WHY_DEEP", {}), resolveFaqNode(tree, "03B_WHY_DEEP", {}));
});

test("empty messages and labels are rejected", () => {
  assert.equal(parseFaqTextForm(tree, defaultForm({ "bubbles__03A_COST": "  " })).ok, false);
  assert.equal(parseFaqTextForm(tree, defaultForm({ "button__00_MAIN__0": " " })).ok, false);
});

test("locked nodes and quote-step choices ignore stored overrides", () => {
  const applied = applyFaqTextOverrides(tree, {
    scopeNote: "",
    nodes: {
      "05E_HOURS": { bubbles: ["Hacked hours."] },
      "02A_TYPE": { buttons: { "0": "Renamed" } },
    },
  });
  assert.deepEqual(resolveFaqNode(applied, "05E_HOURS", {}), resolveFaqNode(tree, "05E_HOURS", {}));
  assert.equal(resolveFaqNode(applied, "02A_TYPE", {}).buttons[0].label, "Residential Cleaning");
});

test("the pinned note can be changed", () => {
  const result = parseFaqTextForm(tree, defaultForm({ scope_note: "My note." }));
  assert.equal(result.ok, true);
  assert.equal(applyFaqTextOverrides(tree, result.data).scopeNote, "My note.");
});
