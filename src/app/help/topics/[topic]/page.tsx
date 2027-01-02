import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ArticleLinks } from "@/components/help/article-links";
import { SearchField } from "@/components/help/search-field";
import { Trail } from "@/components/help/trail";
import { JsonLd } from "@/components/json-ld";
import { inTopic, topicPath } from "@/content/help";
import { TOPICS, type TopicId } from "@/content/help/types";
import { topicMetadata } from "@/content/pages";
import { trailData } from "@/content/structured-data";

type Props = { params: Promise<{ topic: TopicId }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  (Object.keys(TOPICS) as TopicId[])
    .filter((topic) => inTopic(topic).length > 0)
    .map((topic) => ({ topic }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return topicMetadata((await params).topic);
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  return (
    <>
      <JsonLd
        data={trailData([
          { name: "Help center", path: "/help" },
          { name: TOPICS[topic].name, path: topicPath(topic) },
        ])}
      />
      <Header />
      <main
        id="main"
        className="wrap pt-[clamp(1.25rem,3vw,2.5rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]"
      >
        <SearchField />
        <div className="mt-4">
          <Trail />
        </div>
        <h1 className="d h1 mt-1 mb-6">{TOPICS[topic].name}</h1>
        <div className="max-w-[44rem] rounded-md border border-line bg-card px-5 py-2">
          <ArticleLinks slugs={inTopic(topic).map(({ slug }) => slug)} />
        </div>
      </main>
    </>
  );
}
