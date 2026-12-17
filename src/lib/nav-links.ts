/**
 * Where the shared header and footer links go, depending on the page the
 * visitor is on.
 *
 * - Homepage and other pages: the section on the homepage.
 * - Service pages (/services/...): "About" opens the full About page, "How it
 *   works", "Areas we serve" and "Contacts" scroll to the same section of that
 *   page, "Request an estimate" scrolls to that page's own estimate form, and
 *   "Customer feedback" opens the full feedback page.
 * - The About page (/about): same as a service page, using its own sections.
 */

export type NavLinkKey = "about" | "areas" | "contact" | "feedback" | "howitworks" | "estimate";

const ABOUT_PAGE = "/about";
const FEEDBACK_PAGE = "/customer-feedback";
const CONTACT_PAGE = "/contact";

type PageKind = "service" | "about" | "feedback" | "contact" | "other";

function pageKind(pathname: string | null | undefined): PageKind {
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";
  if (path.startsWith("/services/")) return "service";
  if (path === ABOUT_PAGE) return "about";
  if (path === FEEDBACK_PAGE) return "feedback";
  if (path === CONTACT_PAGE) return "contact";
  return "other";
}

export function resolveNavHref(
  key: NavLinkKey,
  pathname: string | null | undefined,
): string {
  const kind = pageKind(pathname);

  switch (key) {
    case "about":
      return kind === "service" || kind === "about" ? ABOUT_PAGE : "/#about";
    case "areas":
      return kind === "service" || kind === "about" ? "#service-area" : "/#service-area";
    case "contact":
      if (kind === "service") return "#service-contact";
      if (kind === "about") return "#about-contact-bottom";
      if (kind === "contact") return CONTACT_PAGE;
      return "/#contact";
    case "estimate":
      return kind === "service" ? "#estimate" : "/#quote";
    case "howitworks":
      return kind === "service" ? "#how-it-works" : "/#protocol";
    case "feedback":
      return kind === "service" || kind === "about" || kind === "feedback"
        ? FEEDBACK_PAGE
        : "/#testimonials";
  }
}
