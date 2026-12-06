/**
 * Returns whether an unauthenticated request to a staff route should be
 * redirected to the staff sign-in page.
 */
export function shouldRedirectUnauthenticatedAdminPath(pathname: string): boolean {
  if (pathname === "/admin/login") {
    return false;
  }

  return pathname === "/admin" || pathname.startsWith("/admin/");
}
