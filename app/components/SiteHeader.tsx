"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CircleHelp, LayoutGrid, Menu, ShieldCheck, Users, X } from "lucide-react";
import { Logo, primary, wrap } from "./SiteChrome";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Features", href: "#features", Icon: LayoutGrid },
  { label: "Squads", href: "#squads", Icon: Users },
  { label: "Security", href: "#security", Icon: ShieldCheck },
  { label: "FAQ", href: "#faq", Icon: CircleHelp },
];

export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    function onScroll() {
      const y = Math.max(window.scrollY, 0);
      // Ignore tiny movements so the bar doesn't flicker.
      if (Math.abs(y - lastY.current) < 8) return;
      const down = y > lastY.current && y > 80;
      setHidden(down);
      if (down) setOpen(false);
      lastY.current = y;
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-md transition-transform duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className={`${wrap} flex h-18 items-center justify-between gap-3`}>
        <Logo />
        <div className="hidden gap-1 text-sm md:flex">
          {links.map(({ label, href, Icon }) => (
            <a key={href} href={href} className="flex items-center gap-2 rounded-full px-4 py-2 transition-colors hover:bg-tint">
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#get" className={`${primary} group hidden! items-center gap-2 md:inline-flex`}>
            Get Kashy
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center  rounded-full border border-line md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-line px-5 py-3 md:hidden">
          {[...links, { label: "Get Kashy", href: "#get", Icon: ArrowRight }].map(({ label, href, Icon }) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="flex  items-center gap-3 rounded-xl px-3 py-3 hover:bg-tint">
              <Icon aria-hidden="true" className="size-5" />
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}