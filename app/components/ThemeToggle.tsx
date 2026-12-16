"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  // Restore the saved choice after the page loads.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) document.documentElement.dataset.theme = saved;
    } catch {}
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch colour theme"
      className="grid size-10 place-items-center rounded-full border border-line">
      <Moon aria-hidden="true" className="size-4 in-data-[theme=dark]:hidden" />
      <Sun aria-hidden="true" className="size-4 not-in-data-[theme=dark]:hidden" />
    </button>
  );
}
