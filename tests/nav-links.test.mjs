import assert from "node:assert/strict";
import test from "node:test";
import { resolveNavHref } from "../src/lib/nav-links.ts";

test("on the homepage every link goes to the homepage section", () => {
  assert.equal(resolveNavHref("about", "/"), "/#about");
  assert.equal(resolveNavHref("areas", "/"), "/#service-area");
  assert.equal(resolveNavHref("contact", "/"), "/#contact");
  assert.equal(resolveNavHref("feedback", "/"), "/#testimonials");
});

test("on a service page the links open the full pages or the page's own sections", () => {
  const path = "/services/carpet-cleaning";
  assert.equal(resolveNavHref("about", path), "/about");
  assert.equal(resolveNavHref("areas", path), "#service-area");
  assert.equal(resolveNavHref("contact", path), "#service-contact");
  assert.equal(resolveNavHref("feedback", path), "/customer-feedback");
});

test("the About page uses its own sections and the full feedback page", () => {
  assert.equal(resolveNavHref("about", "/about"), "/about");
  assert.equal(resolveNavHref("areas", "/about"), "#service-area");
  assert.equal(resolveNavHref("contact", "/about/"), "#about-contact-bottom");
  assert.equal(resolveNavHref("feedback", "/about"), "/customer-feedback");
});

test("other pages fall back to the homepage, and stay put on their own page", () => {
  assert.equal(resolveNavHref("about", "/light-and-deep-cleaning"), "/#about");
  assert.equal(resolveNavHref("areas", null), "/#service-area");
  assert.equal(resolveNavHref("contact", "/contact"), "/contact");
  assert.equal(resolveNavHref("feedback", "/customer-feedback"), "/customer-feedback");
  assert.equal(resolveNavHref("contact", "/privacy-policy"), "/#contact");
});
