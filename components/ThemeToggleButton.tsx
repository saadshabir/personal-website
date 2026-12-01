"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { SITE_THEMES } from "@/lib/themes";

export function ThemeToggleButton() {
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    function syncToolbarColor() {
      const background = getComputedStyle(root).getPropertyValue("--background").trim();
      for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
        if (meta.content !== background) meta.content = background;
      }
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
    syncToolbarColor();
    return () => observer.disconnect();
  }, []);

  function cycleTheme() {
    const current = SITE_THEMES.findIndex((theme) => theme === resolvedTheme);
    setTheme(SITE_THEMES[(current + 1) % SITE_THEMES.length]);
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
