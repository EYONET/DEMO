"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import SignOutButton from "@/app/admin/sign-out-button";
import type { StaffRole } from "@/lib/staff-auth";
import { CmsToastProvider, ToastOnMount, type ToastTone } from "./cms-feedback";
import { signOutStaff } from "./actions";

/**
 * Site content sections in the side panel. Each group can be collapsed:
 * Homepage = used only on the homepage, Service pages = used only on the
 * service pages, Shared = used on both.
 */
type SubnavLink = { href: string; label: string };
type SubnavSubgroup = { id: string; title: string; sections: SubnavLink[] };
type SubnavGroup = {
  id: string;
  title: string;
  sections: SubnavLink[];
  /** Nested collapsible groups, one per service. */
  subgroups?: SubnavSubgroup[];
};

const C = "/admin/content#";

const contentSectionGroups: SubnavGroup[] = [
  {
    id: "homepage",
    title: "Homepage",
    sections: [
      { href: `${C}services`, label: "Services" },
      { href: `${C}homepage`, label: "Homepage" },
      { href: `${C}customer-feedback`, label: "Customer feedback" },
      { href: `${C}homepage-gallery`, label: "Project gallery" },
      { href: `${C}homepage-before-after`, label: "Before & after" },
    ],
  },
  {
    id: "about-page",
    title: "About page",
    sections: [{ href: `${C}about-page`, label: "About page (/about)" }],
  },
  {
    id: "standard-deep",
    title: "Standard & Deep page",
    sections: [
      { href: `${C}standard-deep-page`, label: "Residential text & checklist" },
      { href: `${C}car-detailing-checklist`, label: "Car detailing checklist" },
    ],
  },
  {
    id: "service-pages",
    title: "Service pages",
    sections: [{ href: `${C}service-page-area`, label: "Service area text" }],
    subgroups: [
      {
        id: "svc-residential",
        title: "Residential",
        sections: [
          { href: `${C}residential-page`, label: "Page & pictures" },
          { href: `${C}residential-cleaning-options`, label: "Standard & Deep" },
          { href: `${C}service-about-residential-deep-cleaning`, label: "About this service" },
        ],
      },
      {
        id: "svc-car",
        title: "Car Detailing",
        sections: [
          { href: `${C}car-detailing-page`, label: "Page & picture" },
          { href: `${C}car-detailing-levels`, label: "Levels" },
          { href: `${C}service-about-car-detailing`, label: "About this service" },
        ],
      },
      {
        id: "svc-carpet",
        title: "Carpet Cleaning",
        sections: [
          { href: `${C}service-request-carpet-cleaning`, label: "Page & picture" },
          { href: `${C}service-about-carpet-cleaning`, label: "About this service" },
        ],
      },
      {
        id: "svc-upholstery",
        title: "Upholstery Cleaning",
        sections: [
          { href: `${C}service-request-upholstery-cleaning`, label: "Page & picture" },
          { href: `${C}service-about-upholstery-cleaning`, label: "About this service" },
        ],
      },
      {
        id: "svc-post-construction",
        title: "Post-Construction",
        sections: [
          { href: `${C}service-request-post-construction-cleaning`, label: "Page & picture" },
          { href: `${C}service-about-post-construction-cleaning`, label: "About this service" },
        ],
      },
      {
        id: "svc-move",
        title: "Move-In / Move-Out",
        sections: [{ href: `${C}move-in-move-out-page`, label: "Page, picture & about" }],
      },
      {
        id: "svc-commercial",
        title: "Commercial Cleaning",
        sections: [
          { href: `${C}commercial-page`, label: "Page & picture" },
          { href: `${C}service-about-commercial-cleaning`, label: "About this service" },
        ],
      },
    ],
  },
  {
    id: "shared",
    title: "Shared (homepage + service pages)",
    sections: [
      { href: `${C}service-how-it-works`, label: "How it works" },
      { href: `${C}satisfaction-guarantee`, label: "Satisfaction guarantee" },
      { href: `${C}contact`, label: "Contact details" },
      { href: `${C}service-areas`, label: "Service areas" },
      { href: `${C}faq-text`, label: "FAQ chatbot text" },
      { href: `${C}faq`, label: "FAQ decision tree (advanced)" },
    ],
  },
];

export default function AdminShell({
  children,
  userEmail,
  role,
  toast,
}: {
  children: ReactNode;
  userEmail: string;
  role: StaffRole;
  toast?: { message: string; tone: ToastTone };
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<string[]>([]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const wasDrawerOpen = useRef(false);
  const isContentPage = pathname.startsWith("/admin/content");
  const canViewInquiries = role === "admin" || role === "inquiry_manager";
  const canViewContent = role === "admin" || role === "content_editor";

  useEffect(() => {
    if (!drawerOpen) {
      if (wasDrawerOpen.current) menuButtonRef.current?.focus();
      wasDrawerOpen.current = false;
      return;
    }
    wasDrawerOpen.current = true;
    const getFocusableItems = () =>
      sidebarRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
    getFocusableItems()?.[0]?.focus();

    function handleDrawerKeys(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusableItems();
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleDrawerKeys);
    return () => window.removeEventListener("keydown", handleDrawerKeys);
  }, [drawerOpen]);

  function toggleGroup(id: string) {
    setOpenGroups((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  }

  function closeDrawer() {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <CmsToastProvider>
      {toast && <ToastOnMount message={toast.message} tone={toast.tone} />}
      <div className="admin-shell">
        {drawerOpen && (
          <button
            className="admin-drawer-backdrop"
            type="button"
            aria-label="Close navigation menu"
            onClick={closeDrawer}
          />
        )}
        <aside
          ref={sidebarRef}
          className={`admin-sidebar${drawerOpen ? " is-open" : ""}`}
          id="admin-navigation"
          aria-label="Staff workspace navigation"
        >
          <Link className="admin-sidebar-brand" href="/admin" onClick={closeDrawer}>
            <span className="admin-brand-mark admin-brand-mark-logo" aria-hidden="true">
              <Image src="/logo.png" alt="" width={78} height={78} sizes="39px" />
            </span>
            <span>
              <strong>Crown Cleaning</strong>
              <small>STAFF WORKSPACE</small>
            </span>
          </Link>
          <div className="admin-sidebar-label">WORKSPACE</div>
          <nav className="admin-sidebar-nav" aria-label="Main">
            {canViewInquiries && (
              <Link
                className={`admin-nav-link${!isContentPage ? " is-active" : ""}`}
                href="/admin"
                onClick={closeDrawer}
                aria-current={!isContentPage ? "page" : undefined}
              >
                <span className="admin-nav-icon" aria-hidden="true">↳</span>
                <span>Inquiries</span>
              </Link>
            )}
            {canViewContent && (
              <>
                <Link
                  className={`admin-nav-link${isContentPage ? " is-active" : ""}`}
                  href="/admin/content"
                  onClick={closeDrawer}
                  aria-current={isContentPage ? "page" : undefined}
                >
                  <span className="admin-nav-icon" aria-hidden="true">▤</span>
                  <span>Site content</span>
                </Link>
                {isContentPage && (
                  <nav className="admin-subnav" aria-label="Site content sections">
                    {contentSectionGroups.map((group) => {
                      const isOpen = openGroups.includes(group.id);
                      return (
                        <div
                          key={group.id}
                          className="admin-subnav-group"
                          role="group"
                          aria-label={group.title}
                        >
                          <button
                            className="admin-subnav-title"
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`admin-subnav-${group.id}`}
                            onClick={() => toggleGroup(group.id)}
                          >
                            <span>{group.title}</span>
                            <span className="admin-subnav-chevron" aria-hidden="true">
                              {isOpen ? "▾" : "▸"}
                            </span>
                          </button>
                          {isOpen && (
                            <div className="admin-subnav-links" id={`admin-subnav-${group.id}`}>
                              {group.sections.map((section) => (
                                <Link
                                  key={section.href}
                                  href={section.href}
                                  onClick={closeDrawer}
                                >
                                  {section.label}
                                </Link>
                              ))}
                              {group.subgroups?.map((sub) => {
                                const subOpen = openGroups.includes(sub.id);
                                return (
                                  <div className="admin-subnav-subgroup" key={sub.id}>
                                    <button
                                      className="admin-subnav-title admin-subnav-subtitle"
                                      type="button"
                                      aria-expanded={subOpen}
                                      aria-controls={`admin-subnav-${sub.id}`}
                                      onClick={() => toggleGroup(sub.id)}
                                    >
                                      <span>{sub.title}</span>
                                      <span className="admin-subnav-chevron" aria-hidden="true">
                                        {subOpen ? "▾" : "▸"}
                                      </span>
                                    </button>
                                    {subOpen && (
                                      <div
                                        className="admin-subnav-links admin-subnav-sublinks"
                                        id={`admin-subnav-${sub.id}`}
                                      >
                                        {sub.sections.map((section) => (
                                          <Link
                                            key={section.href}
                                            href={section.href}
                                            onClick={closeDrawer}
                                          >
                                            {section.label}
                                          </Link>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </nav>
                )}
              </>
            )}
          </nav>
          <div className="admin-sidebar-spacer" />
          <a className="admin-sidebar-public-link" href="/" target="_blank" rel="noreferrer">
            <span aria-hidden="true">↗</span> View public website
          </a>
          <Link className="admin-sidebar-public-link" href="/admin/account" onClick={closeDrawer}>
            <span aria-hidden="true">⚙</span> Change password
          </Link>
          <div className="admin-sidebar-account">
            <span className="admin-account-avatar" aria-hidden="true">
              {(userEmail[0] ?? "C").toUpperCase()}
            </span>
            <span className="admin-account-details">
              <strong>{userEmail}</strong>
              <small>{role.replace("_", " ")}</small>
            </span>
            <SignOutButton action={signOutStaff} />
          </div>
        </aside>
        <div className="admin-shell-main">
          <header className="admin-topbar">
            <button
              ref={menuButtonRef}
              className="admin-menu-toggle"
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="admin-navigation"
              onClick={() => setDrawerOpen((open) => !open)}
            >
              <span aria-hidden="true">{drawerOpen ? "×" : "☰"}</span>
              <span className="sr-only">{drawerOpen ? "Close menu" : "Open menu"}</span>
            </button>
            <div className="admin-breadcrumb">
              <span>Staff workspace</span>
              <span aria-hidden="true">/</span>
              <strong>{isContentPage ? "Site content" : pathname.includes("/inquiries/") ? "Inquiry details" : pathname.startsWith("/admin/account") ? "My account" : "Inquiries"}</strong>
            </div>
            <span className="admin-topbar-role">{role.replace("_", " ")}</span>
          </header>
          <main id="main" className="admin-content">{children}</main>
        </div>
      </div>
    </CmsToastProvider>
  );
}
