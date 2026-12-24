"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reads a switcher's result out loud when a choice changes. The switcher itself
 * needs no script; this only adds the announcement for screen readers, which
 * do not notice a panel being shown by CSS.
 *
 * `messages` is keyed by the chosen values: "1" for one group, "1-0" for two.
 */
export function LiveResult({ messages }: { messages: Record<string, string> }) {
  const region = useRef<HTMLParagraphElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const switcher = region.current?.closest(".opt");
    if (!switcher) return;
    const chosen = (group: string) =>
      switcher.querySelector<HTMLInputElement>(
        `input[data-group="${group}"]:checked`,
      )?.value;
    const onChange = () => {
      const key = [chosen("a"), chosen("b")].filter(Boolean).join("-");
      setMessage(messages[key] ?? "");
    };
    switcher.addEventListener("change", onChange);
    return () => switcher.removeEventListener("change", onChange);
  }, [messages]);

  return (
    <p ref={region} className="sr" role="status">
      {message}
    </p>
  );
}
