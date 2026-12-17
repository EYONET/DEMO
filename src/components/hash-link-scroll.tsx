"use client";

import { useEffect } from "react";

/**
 * Makes links to a spot on the page you are already on (for example
 * "#contact" or "/#quote") always scroll there. Without this, clicking the
 * same link a second time, after scrolling away, can do nothing.
 */
export default function HashLinkScroll() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.hash.length < 2
      ) {
        return;
      }

      let id = url.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // keep the raw id
      }

      // Wait a moment so the router and any menu that closes have finished.
      window.setTimeout(() => {
        const element = document.getElementById(id);
        if (!element) return;
        element.scrollIntoView({ block: "start" });
        if (window.location.hash !== url.hash) {
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      }, 60);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
