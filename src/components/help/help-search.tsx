"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { type HelpEntry, prepare, search } from "@/lib/help-search";
import { SearchField } from "./search-field";

/** Asked first, before anybody typed. */
const TRY = ["refund", "add PIN", "sold out", "printer", "split check"];

/**
 * The search of the help center. Results take the place of the topics while
 * something is typed. What was typed is in the address, so the browser's Back
 * button returns to the results, and the search of an article's page leads here.
 */
export function HelpSearch({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [typed, setTyped] = useState("");
  const [entries, setEntries] = useState<HelpEntry[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const read = () =>
      setTyped(new URLSearchParams(window.location.search).get("q") ?? "");
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const looking = typed.trim() !== "";
  useEffect(() => {
    if (!looking || entries) return;
    let over = false;
    fetch("/help/search.json")
      .then((answer) => {
        if (!answer.ok) throw new Error(String(answer.status));
        return answer.json();
      })
      .then((all: HelpEntry[]) => {
        if (over) return;
        setEntries(all);
        setFailed(false);
      })
      .catch(() => {
        if (!over) setFailed(true);
      });
    return () => {
      over = true;
    };
  }, [looking, entries]);

  const ready = useMemo(() => entries && prepare(entries), [entries]);
  const results = useMemo(
    () => (ready ? search(ready, typed) : undefined),
    [ready, typed],
  );

  const change = (next: string) => {
    setTyped(next);
    const query = next.trim() ? `?q=${encodeURIComponent(next.trim())}` : "";
    window.history.replaceState(null, "", `/help${query}`);
  };

  return (
    <>
      <SearchField
        value={typed}
        onChange={change}
        onSubmit={() => {
          if (results?.[0]) router.push(`/help/${results[0].slug}`);
        }}
      />
      {!looking && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.9375rem]">
          <span className="text-mut">Try</span>
          {TRY.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => change(word)}
              className="min-h-[2.75rem] cursor-pointer rounded-md border border-line bg-card px-3 font-semibold hover:opacity-80"
            >
              {word}
            </button>
          ))}
        </div>
      )}
      <p role="status" className={looking ? "mt-5 text-mut" : "sr"}>
        {!looking
          ? ""
          : failed
            ? "Search isn’t loading. Check your connection and type again."
            : !results
              ? "Searching…"
              : results.length === 0
                ? `No results for “${typed.trim()}”. Try a shorter word.`
                : `${results.length} ${results.length === 1 ? "result" : "results"}`}
      </p>
      {looking && results && results.length > 0 && (
        <ul className="mt-3 grid list-none gap-0 p-0" aria-label="Results">
          {results.map(({ slug, title, answer, topic, place }) => (
            <li key={slug} className="border-t border-line last:border-b">
              <Link
                href={`/help/${slug}`}
                className="group block py-4 no-underline"
              >
                <span className="block text-[1.1875rem] font-bold group-hover:underline">
                  {title}
                </span>
                <span className="mt-1 block text-ink2">{answer}</span>
                <span className="mt-1 block text-[0.875rem] text-mut">
                  {place} · {topic}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div hidden={looking}>{children}</div>
    </>
  );
}
