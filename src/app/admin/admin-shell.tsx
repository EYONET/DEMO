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
const contentSectionGroups = [
  {
    id: "homepage",
    title: "Homepage",
    sections: [
      { href: "/admin/content#services", label: "Services" },
      { href: "/admin/content#homepage", label: "Homepage" },
      { href: "/admin/content#customer-feedback", label: "Customer feedback" },
      { href: "/admin/content#homepage-gallery", label: "Project gallery" },
      { href: "/admin/content#homepage-before-after", label: "Before & after" },
      { href: "/admin/content#standard-deep-page", label: "Standard & Deep page" },
    ],
  },
  {
    id: "about-page",
    title: "About page",
    sections: [{ href: "/admin/content#about-page", label: "About page (/about)" }],
  },
  {
    id: "service-pages",
    title: "Service pages",
    sections: [
      { href: "/admin/content#service-page-area", label: "Service area text" },
      { href: "/admin/content#residential-cleaning-options", label: "Residential: Standard & Deep" },
      { href: "/admin/content#car-detailing-levels", label: "Car Detailing: levels" },
      { href: "/admin/content#service-request-carpet-cleaning", label: "Carpet Cleaning page" },
      { href: "/admin/content#service-request-upholstery-cleaning", label: "Upholstery Cleaning page" },
      { href: "/admin/content#service-request-post-construction-cleaning", label: "Post-Construction page" },
      { href: "/admin/content#move-in-move-out-page", label: "Move-In / Move-Out page" },
      { href: "/admin/content#commercial-page", label: "Commercial Cleaning page" },
      { href: "/admin/content#residential-page", label: "Residential page" },
      { href: "/admin/content#car-detailing-page", label: "Car Detailing page" },
      { href: "/admin/content#service-about", label: "About this service" },
    ],
  },
  {
    id: "shared",
    title: "Shared (homepage + service pages)",
    sections: [
      { href: "/admin/content#service-how-it-works", label: "How it works" },
      { href: "/admin/content#satisfaction-guarantee", label: "Satisfaction guarantee" },
      { href: "/admin/content#contact", label: "Contact details" },
      { href: "/admin/content#service-areas", label: "Service areas" },
      { href: "/admin/content#faq", label: "FAQ decision tree" },
    ],
  },
] as const;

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
              <strong>{isContentPage ? "Site content" : pathname.includes("/inquiries/") ? "Inquiry details" : "Inquiries"}</strong>
            </div>
            <span className="admin-topbar-role">{role.replace("_", " ")}</span>
          </header>
          <main id="main" className="admin-content">{children}</main>
        </div>
      </div>
    </CmsToastProvider>
  );
}
