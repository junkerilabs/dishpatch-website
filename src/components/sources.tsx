import { SOURCES, type SourceId } from "@/content/sources";

/** Where a page's outside facts come from, and when each was read. */
export function Sources({ ids }: { ids: readonly SourceId[] }) {
  return (
    <section
      aria-labelledby="sources"
      className="mt-10 max-w-[44em] border-t border-line pt-5 text-[0.9375rem] text-ink2"
    >
      <h2 id="sources" className="text-[1.0625rem] font-bold text-ink">
        Sources
      </h2>
      <ul className="mt-2 grid gap-1">
        {ids.map((id) => (
          <li key={id}>
            <a href={SOURCES[id].href} className="underline">
              {SOURCES[id].name}
            </a>
            , read {SOURCES[id].readOn}
          </li>
        ))}
      </ul>
    </section>
  );
}
