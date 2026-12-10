import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SERVICE_PAGE_OPTIONS,
  contractServiceFieldName,
  defaultServiceHowItWorksSettings,
  getHowItWorksSteps,
  parseServiceHowItWorksForm,
  parseServiceHowItWorksSettings,
} from "../src/lib/service-how-it-works.ts";

const clone = (value) => JSON.parse(JSON.stringify(value));

function toFormFields(settings, overrides = {}) {
  const fields = {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    send_title: settings.send.title,
    send_body: settings.send.body,
    discuss_title: settings.discuss.title,
    discuss_body: settings.discuss.body,
    contract_title: settings.contract.title,
    contract_body: settings.contract.body,
    confirm_title: settings.confirm.title,
    confirm_body: settings.confirm.body,
    ...overrides,
  };
  for (const slug of settings.contractServices) {
    fields[contractServiceFieldName(slug)] = "on";
  }
  return (name) => fields[name] ?? "";
}

test("defaults validate and round-trip through the form", () => {
  assert.deepEqual(
    parseServiceHowItWorksSettings(clone(defaultServiceHowItWorksSettings)),
    defaultServiceHowItWorksSettings,
  );
  const result = parseServiceHowItWorksForm(toFormFields(defaultServiceHowItWorksSettings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, defaultServiceHowItWorksSettings);
});

test("every service shows 3 steps by default, in order", () => {
  for (const { slug } of SERVICE_PAGE_OPTIONS) {
    const steps = getHowItWorksSteps(defaultServiceHowItWorksSettings, slug);
    assert.deepEqual(steps.map((step) => step.key), ["send", "discuss", "confirm"]);
  }
});

test("the contract step sits between Discuss and Confirm only where enabled", () => {
  const settings = { ...clone(defaultServiceHowItWorksSettings), contractServices: ["commercial-cleaning"] };
  assert.deepEqual(
    getHowItWorksSteps(settings, "commercial-cleaning").map((step) => step.key),
    ["send", "discuss", "contract", "confirm"],
  );
  assert.equal(getHowItWorksSteps(settings, "carpet-cleaning").length, 3);
});

test("ticked services are read from the form", () => {
  const settings = {
    ...clone(defaultServiceHowItWorksSettings),
    contractServices: ["commercial-cleaning", "car-detailing"],
  };
  const result = parseServiceHowItWorksForm(toFormFields(settings));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data.contractServices.sort(), ["car-detailing", "commercial-cleaning"]);
});

test("empty text and unknown services are rejected", () => {
  const empty = parseServiceHowItWorksForm(toFormFields(defaultServiceHowItWorksSettings, { send_title: "  " }));
  assert.equal(empty.ok, false);
  assert.throws(() =>
    parseServiceHowItWorksSettings({ ...clone(defaultServiceHowItWorksSettings), contractServices: ["nope"] }),
  );
  assert.throws(() => parseServiceHowItWorksSettings({ eyebrow: "x" }));
});
