import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { ArticleLinks } from "@/components/help/article-links";
import { HelpSearch } from "@/components/help/help-search";
import { JsonLd } from "@/components/json-ld";
import { FIRST_DAY, inTopic, topicPath, topicsFor } from "@/content/help";
import { type Reader, TOPICS } from "@/content/help/types";
import { pageMetadata } from "@/content/pages";
import { pageData } from "@/content/structured-data";

export const metadata: Metadata = pageMetadata("help");

const READERS: { id: Reader; name: string }[] = [
  { id: "staff", name: "Staff" },
  { id: "manager", name: "Managers and owners" },
];

export default function HelpPage() {
  return (
    <>
      <JsonLd data={pageData("help", "Help center")} />
      <Header />
      <main
        id="main"
        className="wrap pt-[clamp(1.75rem,5vw,4rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]"
      >
        <h1 className="d h1 mb-6">Help center</h1>
        <HelpSearch>
          <section aria-labelledby="first-day" className="mt-10">
            <h2 id="first-day" className="d h2 mb-5">
              First day
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {READERS.map(({ id, name }) => (
                <div
                  key={id}
                  className="rounded-md border border-line bg-card px-5 pt-4 pb-2"
                >
                  <h3 className="mb-1 text-[1.125rem] font-bold">{name}</h3>
                  <ArticleLinks slugs={FIRST_DAY[id]} />
                </div>
              ))}
            </div>
          </section>
          {READERS.map(({ id, name }) => (
            <section
              key={id}
              aria-labelledby={`for-${id}`}
              className="mt-[clamp(2.5rem,5vw,4rem)]"
            >
              <h2 id={`for-${id}`} className="d h2 mb-5">
                {name}
              </h2>
              <ul className="grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {topicsFor(id).map((topic) => (
                  <li key={topic}>
                    <Link
                      href={topicPath(topic)}
                      className="flex min-h-[4rem] items-center justify-between gap-3 rounded-md border border-line bg-card px-5 py-3 font-bold no-underline hover:underline"
                    >
                      {TOPICS[topic].name}
                      <span className="text-[0.9375rem] font-medium text-mut">
                        {inTopic(topic).length}
                        <span className="sr"> articles</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </HelpSearch>
      </main>
    </>
  );
}
