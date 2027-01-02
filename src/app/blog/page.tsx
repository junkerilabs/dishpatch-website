import type { Metadata } from "next";
import { ArticleList } from "@/components/blog/article-list";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { ARTICLES } from "@/content/articles";
import { pageMetadata } from "@/content/pages";
import { DEMO_HREF } from "@/content/site";
import { pageData } from "@/content/structured-data";

export const metadata: Metadata = pageMetadata("blog");

export default function BlogPage() {
  return (
    <>
      <JsonLd data={pageData("blog", "Blog")} />
      <Header />
      <main id="main">
        <div className="wrap pt-[clamp(1.75rem,5vw,4rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]">
          <h1 className="d h1">For restaurant owners</h1>
          <p className="lead mt-4 mb-8 max-w-[38em]">
            Short guides to orders, apps and the phone. Every figure has its
            source under the article.
          </p>
          <ArticleList articles={Object.values(ARTICLES)} />
        </div>
        <ClosingCall
          title="Rather talk it through?"
          text="Bring a month of your own order numbers to a 20-minute call and we will work it out with you."
          demoHref={DEMO_HREF}
          secondary={{
            label: "Try the calculator",
            href: "/commission-calculator",
          }}
        />
      </main>
    </>
  );
}
