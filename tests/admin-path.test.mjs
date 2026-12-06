import assert from "node:assert/strict";
import { test } from "node:test";
import { shouldRedirectUnauthenticatedAdminPath } from "../src/lib/admin-path.ts";

test("redirects unauthenticated requests to /admin and nested admin routes", () => {
  for (const pathname of [
    "/admin",
    "/admin/",
    "/admin/content",
    "/admin/inquiries/123",
  ]) {
    assert.equal(shouldRedirectUnauthenticatedAdminPath(pathname), true);
  }
});

test("does not redirect the staff login page or public routes", () => {
  for (const pathname of ["/admin/login", "/", "/about", "/admin-info"]) {
    assert.equal(shouldRedirectUnauthenticatedAdminPath(pathname), false);
  }
});
