import { z } from "zod";
import type { DefaultFaqTree } from "@/lib/faq-default";

/** `site_settings.key` that stores wording changes to the guided FAQ chatbot. */
export const FAQ_TEXT_KEY = "faq_text";

/**
 * Nodes whose text is built from the CMS contact details or the visitor's
 * choices. Their wording is not editable here; contact details are edited in
 * "Contact details".
 */
export const FAQ_LOCKED_NODES: readonly string[] = ["02F_CONFIRM", "06C_HANDOFF", "05E_HOURS"];

export type FaqTextNodeOverride = {
  /** Replaces the chat bubbles of the node, in order. */
  bubbles?: string[];
  /** Replaces button labels by their position in the node. */
  buttons?: Record<string, string>;
};

export type FaqTextSettings = {
  /** Replaces the pinned note at the top of the chat. Empty keeps the default. */
  scopeNote: string;
  nodes: Record<string, FaqTextNodeOverride>;
};

export const defaultFaqTextSettings: FaqTextSettings = { scopeNote: "", nodes: {} };

function text(label: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);
}

const nodeSchema = z
  .object({
    bubbles: z.array(text("Each chat message", 600)).min(1).max(8).optional(),
    buttons: z.record(z.string().regex(/^\d{1,2}$/), text("Each button label", 60)).optional(),
  })
  .strict();

const settingsSchema = z
  .object({
    scopeNote: z.string().trim().max(300, "The pinned note must be 300 characters or fewer."),
    nodes: z.record(z.string().min(1).max(60), nodeSchema),
  })
  .strict();

/** Validates stored settings. Throws if they are invalid. */
export function parseFaqTextSettings(value: unknown): FaqTextSettings {
  const parsed = settingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored FAQ text settings are invalid.", { cause: parsed.error });
  }
  return parsed.data;
}

export type EditableFaqButton = { index: number; label: string; editable: boolean };
export type EditableFaqNode = {
  id: string;
  /** Readable name: the label of the button that opens this question. */
  title: string;
  /** The part of the chatbot this question belongs to. */
  section: string;
  bubbles: string[];
  buttons: EditableFaqButton[];
};

const FAQ_SECTIONS: Record<string, string> = {
  "00": "Main menu",
  "01": "Cleaning services",
  "02": "Get a quote & book",
  "03": "Pricing, quotes & policies",
  "04": "Supplies, safety, pets & access",
  "05": "Booking, timing & coverage",
  "06": "Help choosing & speaking with the team",
};

const TITLE_OVERRIDES: Record<string, string> = {
  "02A_TYPE": "Quote step 1: type of cleaning",
  "02B_SIZE": "Quote step 2: size",
  "02C_COND": "Quote step 3: condition",
  "02D_TIME": "Quote step 4: timing",
  "02E_DONE": "Quote step 5: pricing note",
  "06A_COMPARE": "Standard vs. Deep Clean",
};

function titleOf(tree: DefaultFaqTree, id: string): string {
  if (TITLE_OVERRIDES[id]) return TITLE_OVERRIDES[id];
  if (id === tree.rootId) return "Main menu";
  for (const node of Object.values(tree.nodes)) {
    if (typeof node.buttons === "function") continue;
    const button = node.buttons.find((candidate) => candidate.target === id);
    if (button) return button.label.replace(/^←\s*/, "");
  }
  return id;
}

/** The nodes of the default tree whose text staff can change, in tree order. */
export function listEditableFaqNodes(tree: DefaultFaqTree): EditableFaqNode[] {
  const result: EditableFaqNode[] = [];
  for (const [id, node] of Object.entries(tree.nodes)) {
    if (FAQ_LOCKED_NODES.includes(id)) continue;
    if (typeof node.bubbles === "function") continue;
    const buttons: EditableFaqButton[] =
      typeof node.buttons === "function"
        ? []
        : node.buttons.map((button, index) => ({
            index,
            label: button.label,
            // Buttons that record the visitor's choice drive the quote steps, so they stay fixed.
            editable: !button.record,
          }));
    result.push({
      id,
      title: titleOf(tree, id),
      section: FAQ_SECTIONS[id.slice(0, 2)] ?? "Other",
      bubbles: node.bubbles,
      buttons,
    });
  }
  return result;
}

/** Returns a copy of the tree with the staff's wording applied. */
export function applyFaqTextOverrides(
  tree: DefaultFaqTree,
  settings: FaqTextSettings,
): DefaultFaqTree {
  const nodes = { ...tree.nodes };
  for (const [id, override] of Object.entries(settings.nodes)) {
    const node = nodes[id];
    if (!node || FAQ_LOCKED_NODES.includes(id)) continue;

    let bubbles = node.bubbles;
    if (override.bubbles && typeof bubbles !== "function") bubbles = override.bubbles;

    let buttons = node.buttons;
    if (override.buttons && typeof buttons !== "function") {
      buttons = buttons.map((button, index) => {
        const label = override.buttons?.[String(index)];
        return label && !button.record ? { ...button, label } : button;
      });
    }
    nodes[id] = { bubbles, buttons };
  }
  return {
    ...tree,
    scopeNote: settings.scopeNote || tree.scopeNote,
    nodes,
  };
}

export type FaqTextFormResult =
  | { ok: true; data: FaqTextSettings }
  | { ok: false; message: string };

/**
 * Turns the CMS form into settings. Only wording that differs from the
 * default tree is stored, so later changes to the defaults still reach nodes
 * staff never touched. `get` returns "" for a missing field.
 */
export function parseFaqTextForm(
  tree: DefaultFaqTree,
  get: (name: string) => string,
): FaqTextFormResult {
  const nodes: Record<string, FaqTextNodeOverride> = {};

  for (const node of listEditableFaqNodes(tree)) {
    const override: FaqTextNodeOverride = {};

    const submittedBubbles = get(`bubbles__${node.id}`)
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (submittedBubbles.length === 0) {
      return { ok: false, message: "Each question needs at least one chat message." };
    }
    if (JSON.stringify(submittedBubbles) !== JSON.stringify(node.bubbles)) {
      override.bubbles = submittedBubbles;
    }

    const buttons: Record<string, string> = {};
    for (const button of node.buttons) {
      if (!button.editable) continue;
      const submitted = get(`button__${node.id}__${button.index}`).trim();
      if (!submitted) {
        return { ok: false, message: "Button labels cannot be empty." };
      }
      if (submitted !== button.label) buttons[String(button.index)] = submitted;
    }
    if (Object.keys(buttons).length > 0) override.buttons = buttons;

    if (override.bubbles || override.buttons) nodes[node.id] = override;
  }

  const scopeSubmitted = get("scope_note").trim();
  const parsed = settingsSchema.safeParse({
    scopeNote: scopeSubmitted === tree.scopeNote ? "" : scopeSubmitted,
    nodes,
  });
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Review the FAQ text." };
  }
  return { ok: true, data: parsed.data };
}
