"use client";

import { useEffect } from "react";

/** The id an address's `#` part names, or "" when it cannot be read, as in a lone percent sign. */
export function linkedId(hash: string): string {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return "";
  }
}

/**
 * Opens the question a link points at: /#faq-own-domain opens that question.
 * Without script the link still scrolls to the question, closed.
 */
export function OpenLinkedQuestion() {
  useEffect(() => {
    const open = () => {
      const id = linkedId(window.location.hash);
      const target = id ? document.getElementById(id) : null;
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
