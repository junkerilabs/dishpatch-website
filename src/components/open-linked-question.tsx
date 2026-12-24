"use client";

import { useEffect } from "react";

/**
 * Opens the question a link points at: /#faq-own-domain opens that question.
 * Without script the link still scrolls to the question, closed.
 */
export function OpenLinkedQuestion() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
