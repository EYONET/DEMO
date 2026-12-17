"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, MouseEvent } from "react";
import { resolveNavHref } from "@/lib/nav-links";
import type { ServiceLink } from "@/lib/premade-services";

// The full desktop menu is shown above 1200px (see globals.css).
const HOVER_QUERY = "(min-width: 1201px) and (hover: hover)";
const HOVER_CLOSE_DELAY_MS = 180;

function canHover() {
  return typeof window !== "undefined" && window.matchMedia(HOVER_QUERY).matches;
}

export default function MobileNavigation({
  showBeforeAfter,
  addedServices = [],
}: {
  showBeforeAfter: boolean;
  addedServices?: ServiceLink[];
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const solutionsTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(solutionsTimer.current);
    };
  }, []);

  function closeMenu() {
    setIsOpen(false);
    setSolutionsOpen(false);
  }

  // On a service page, "How It Works" scrolls to that page's own section.
  // Anywhere else (or if the page has no such section) it goes to the homepage one.
  function goToHowItWorks(event: MouseEvent<HTMLAnchorElement>) {
    closeMenu();
    if (!pathname?.startsWith("/services/")) return;
    const target = document.getElementById("how-it-works");
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", "#how-it-works");
  }

  // Hover opens the dropdowns on desktop with a mouse; leaving closes them
  // after a short delay so the menu doesn't flicker.
  function hoverOpen(
    timer: { current: number | undefined },
    setOpen: (open: boolean) => void,
  ) {
    if (!canHover()) return;
    window.clearTimeout(timer.current);
    setOpen(true);
  }

  function hoverClose(
    timer: { current: number | undefined },
    setOpen: (open: boolean) => void,
  ) {
    if (!canHover()) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setOpen(false);
    }, HOVER_CLOSE_DELAY_MS);
  }

  // Click/tap and keyboard (Enter/Space) still work. With a mouse on desktop
  // the menu is already open from hovering, so a click keeps it open.
  function summaryClick(
    event: MouseEvent<HTMLElement>,
    setOpen: (update: (open: boolean) => boolean) => void,
  ) {
    event.preventDefault();
    if (canHover()) setOpen(() => true);
    else setOpen((open) => !open);
  }

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape") return;
    setSolutionsOpen(false);
    event.currentTarget.querySelector<HTMLElement>("summary")?.focus();
  }

  function closeWhenFocusLeaves(event: FocusEvent<HTMLElement>) {
    if (!canHover()) return;
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setSolutionsOpen(false);
    }
  }

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="primary-nav"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`primary-nav${isOpen ? " is-open" : ""}`}
        id="primary-nav"
        aria-label="Main navigation"
      >
        <details
          className="nav-dropdown"
          open={solutionsOpen}
          onMouseEnter={() => hoverOpen(solutionsTimer, setSolutionsOpen)}
          onMouseLeave={() => hoverClose(solutionsTimer, setSolutionsOpen)}
          onKeyDown={closeOnEscape}
          onBlur={closeWhenFocusLeaves}
        >
          <summary onClick={(event) => summaryClick(event, setSolutionsOpen)}>Solutions</summary>
          <div className="nav-dropdown-menu">
            <Link href="/services/commercial-cleaning" onClick={closeMenu}>Commercial Cleaning</Link>
            <Link href="/services/carpet-cleaning" onClick={closeMenu}>Carpet Cleaning</Link>
            <Link href="/services/upholstery-cleaning" onClick={closeMenu}>Upholstery Cleaning</Link>
            <Link href="/services/move-in-move-out-cleaning" onClick={closeMenu}>Move-in / Move-out Cleaning</Link>
            <Link href="/services/residential-deep-cleaning" onClick={closeMenu}>Residential Deep Cleaning</Link>
            <Link href="/services/post-construction-cleaning" onClick={closeMenu}>Post-Construction Cleaning</Link>
            <Link href="/services/car-detailing" onClick={closeMenu}>Car Detailing</Link>
            {addedServices.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeMenu}>
                {service.title}
              </Link>
            ))}
          </div>
        </details>
        {showBeforeAfter && <Link href="/#before-after" onClick={closeMenu}>Before &amp; after</Link>}
        <Link href="/#protocol" onClick={goToHowItWorks}>How It Works</Link>
        <Link href={resolveNavHref("about", pathname)} onClick={closeMenu}>About</Link>
        <Link href={resolveNavHref("areas", pathname)} onClick={closeMenu}>Areas We Serve</Link>
        <Link href={resolveNavHref("feedback", pathname)} onClick={closeMenu}>Customer Feedback</Link>
        <Link href={resolveNavHref("contact", pathname)} onClick={closeMenu}>Contacts</Link>
        <Link className="button button-small button-dark nav-cta" href={resolveNavHref("estimate", pathname)} onClick={closeMenu}>
          Get a quote <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </>
  );
}