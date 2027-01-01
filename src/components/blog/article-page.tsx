import Link from "next/link";
import type { ReactNode } from "react";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { Sources } from "@/components/sources";
import { ARTICLES, type ArticleId, dayInWords } from "@/content/articles";
import { DEMO_HREF, PRICING_HREF, SITE_NAME } from "@/content/site";
import { articleData } from "@/content/structured-data";
import { ArticleList } from "./article-list";

/** An article: its title and day, the text, its sources and the other articles. */
export function ArticlePage({
  id,
  children,
}: {
  id: ArticleId;
  children: ReactNode;
}) {
  const article = ARTICLES[id];
  const others = Object.values(ARTICLES).filter(
    ({ slug }) => slug !== article.slug,
  );
  return (
    <>
      <JsonLd data={articleData(article)} />
      <Header />
      <main id="main">
        <article className="wrap pt-[clamp(1.75rem,5vw,4rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]">
          <p>
            <Link href="/blog" className="more">
              Blog
            </Link>
          </p>
          <h1 className="d h1 max-w-[18em]">{article.title}</h1>
          <p className="lead mt-4 max-w-[38em]">{article.description}</p>
          <p className="mt-4 text-[0.9375rem] text-mut">
            {SITE_NAME},{" "}
            <time dateTime={article.published}>
              {dayInWords(article.published)}
            </time>
          </p>
          <div className="prose mt-8">{children}</div>
          <Sources ids={article.sources} />
        </article>
        <section aria-labelledby="more-articles" className="band">
          <div className="wrap sec">
            <h2 id="more-articles" className="d h2 mb-6">
              Keep reading
            </h2>
            <ArticleList articles={others} level={3} />
          </div>
        </section>
        <ClosingCall
          title="See it running before you decide"
          text="A 20-minute call with someone who knows the product. We walk through a restaurant’s site, live orders and the admin, and answer what you ask."
          demoHref={DEMO_HREF}
          secondary={
            PRICING_HREF ? { label: "See pricing", href: PRICING_HREF } : null
          }
        />
      </main>
    </>
  );
}
