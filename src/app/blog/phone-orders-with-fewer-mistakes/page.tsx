import type { Metadata } from "next";
import { ArticlePage } from "@/components/blog/article-page";
import { PhoneOrdersWithFewerMistakes } from "@/content/articles/phone-orders-with-fewer-mistakes";
import { articleMetadata } from "@/content/pages";

export const metadata: Metadata = articleMetadata("phoneOrders");

export default function Page() {
  return (
    <ArticlePage id="phoneOrders">
      <PhoneOrdersWithFewerMistakes />
    </ArticlePage>
  );
}
