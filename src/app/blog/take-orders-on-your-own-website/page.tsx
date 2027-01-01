import type { Metadata } from "next";
import { ArticlePage } from "@/components/blog/article-page";
import { TakeOrdersOnYourOwnWebsite } from "@/content/articles/take-orders-on-your-own-website";
import { articleMetadata } from "@/content/pages";

export const metadata: Metadata = articleMetadata("ownWebsite");

export default function Page() {
  return (
    <ArticlePage id="ownWebsite">
      <TakeOrdersOnYourOwnWebsite />
    </ArticlePage>
  );
}
