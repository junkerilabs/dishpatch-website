import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { ArticleLinks } from "@/components/help/article-links";
import { Rich } from "@/components/help/rich";
import { SearchField } from "@/components/help/search-field";
import { Trail } from "@/components/help/trail";
import { JsonLd } from "@/components/json-ld";
import { dayInWords } from "@/content/articles";
import {
  articleBy,
  articlePath,
  HELP,
  HELP_UPDATED,
  topicPath,
} from "@/content/help";
import {
  type HelpArticle,
  type Part,
  type Picture,
  TOPICS,
} from "@/content/help/types";
import { helpMetadata } from "@/content/pages";
import { SITE_NAME } from "@/content/site";
import { trailData } from "@/content/structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => HELP.map(({ slug }) => ({ slug }));

const articleOf = async ({ params }: Props) =>
  articleBy((await params).slug) as HelpArticle;

export async function generateMetadata(props: Props): Promise<Metadata> {
  return helpMetadata(await articleOf(props));
}

export default async function HelpArticlePage(props: Props) {
  const article = await articleOf(props);
  const { slug, title, topic, place, answer, needs, parts, from, related } =
    article;
  return (
    <>
      <JsonLd
        data={trailData([
          { name: "Help center", path: "/help" },
          { name: TOPICS[topic].name, path: topicPath(topic) },
          { name: title, path: articlePath(slug) },
        ])}
      />
      <Header />
      <main
        id="main"
        className="wrap pt-[clamp(1.25rem,3vw,2.5rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]"
      >
        <SearchField />
        <div className="mt-4">
          <Trail topic={topic} />
        </div>
        <article>
          <h1 className="d mt-1 max-w-[22em] text-[clamp(1.875rem,3.6vw,2.75rem)]">
            {title}
          </h1>
          <p className="lead mt-4 max-w-[38em]">
            <Rich text={answer} />
          </p>
          <div className="help prose mt-7">
            {(needs || from) && (
              <div className="rounded-md border border-line bg-card px-5 py-4">
                <h2 className="eb">Before you start</h2>
                <ul className="mt-2">
                  {from && (
                    <li>
                      You need {from.app} {from.version} or newer.
                    </li>
                  )}
                  {needs?.map((need) => (
                    <li key={need}>
                      <Rich text={need} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {parts.map((part) => (
              <ArticlePart key={JSON.stringify(part)} part={part} />
            ))}
          </div>
          <p className="mt-8 text-[0.875rem] text-mut">
            {place} · Updated{" "}
            <time dateTime={HELP_UPDATED}>{dayInWords(HELP_UPDATED)}</time>
          </p>
        </article>
        <section
          aria-labelledby="related"
          className="mt-8 max-w-[44rem] rounded-md border border-line bg-card px-5 pt-4 pb-2"
        >
          <h2 id="related" className="mb-1 text-[1.125rem] font-bold">
            Related
          </h2>
          <ArticleLinks slugs={related} />
        </section>
        <p className="mt-6">
          Didn’t find the answer?{" "}
          <Link href="/contact" className="font-bold underline">
            Contact {SITE_NAME} support
          </Link>
        </p>
      </main>
    </>
  );
}

function ArticlePart({ part }: { part: Part }) {
  const { heading, text, steps, points, picture } = part;
  return (
    <section>
      {heading && <h2>{heading}</h2>}
      {text && (
        <p>
          <Rich text={text} />
        </p>
      )}
      {steps && (
        <ol>
          {steps.map((step) => (
            <li key={step}>
              <Rich text={step} />
            </li>
          ))}
        </ol>
      )}
      {picture && <Figure picture={picture} />}
      {points && (
        <ul>
          {points.map((point) => (
            <li key={point}>
              <Rich text={point} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const Figure = ({
  picture: { file, alt, width, height },
}: {
  picture: Picture;
}) => (
  <Image
    src={`/help-pictures/${file}.webp`}
    alt={alt}
    width={width}
    height={height}
    sizes={`(max-width: 760px) 92vw, ${Math.min(width, 720)}px`}
    className="shot"
    style={{ maxWidth: width }}
  />
);
