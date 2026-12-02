"use client";

import { useEffect } from "react";
import { DEFAULT_SITE_THEME, SITE_THEMES } from "@/lib/themes";

export function ThemeToggleButton() {
  useEffect(() => {
    const root = document.documentElement;
    function syncToolbarColor() {
      const background = getComputedStyle(root).getPropertyValue("--background").trim();
      for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
        if (meta.content !== background) meta.content = background;
      }
    }

    function resetRestoredTheme(event: PageTransitionEvent) {
      if (event.persisted) root.dataset.theme = DEFAULT_SITE_THEME;
    }

    const observer = new MutationObserver(syncToolbarColor);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    // Route transitions can replace the viewport tags while the palette stays selected.
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["content"],
    });
    window.addEventListener("pageshow", resetRestoredTheme);
    syncToolbarColor();
    return () => {
      window.removeEventListener("pageshow", resetRestoredTheme);
      observer.disconnect();
    };
  }, []);

  function cycleTheme() {
    const root = document.documentElement;
    const current = SITE_THEMES.findIndex((theme) => theme === root.dataset.theme);
    root.dataset.theme = SITE_THEMES[(current + 1) % SITE_THEMES.length];
  }

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="portfolio-action"
      aria-label="Cycle color theme"
    >
      <span className="theme-label">Theme </span>
      <span className="action-mark" aria-hidden="true">[⬏]</span>
    </button>
  );
}
