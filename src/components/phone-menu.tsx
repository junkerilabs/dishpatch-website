"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { NavLink } from "@/content/site";
import { MenuIcon } from "./icons";

/**
 * The phone menu. It is a <details>, so it opens and closes without script.
 * Script adds what a menu should also do: Escape closes it and puts focus back
 * on the button, and choosing a link or tapping outside closes it.
 */
export function PhoneMenu({ links }: { links: NavLink[] }) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  useEffect(() => {
    const menu = details.current;
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      menu.open = false;
      summary.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const close = () => {
    if (details.current) details.current.open = false;
  };

  return (
    <details ref={details} className="mnav min-[900px]:hidden">
      <summary ref={summary} aria-label="Menu">
        <MenuIcon />
      </summary>
      <nav aria-label="Main, phone">
        {links.map(({ label, href }) => (
          <Link key={href} href={href} onClick={close}>
            {label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
