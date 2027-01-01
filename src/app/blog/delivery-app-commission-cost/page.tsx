import type { Metadata } from "next";
import { ArticlePage } from "@/components/blog/article-page";
import { DeliveryAppCommissionCost } from "@/content/articles/delivery-app-commission-cost";
import { articleMetadata } from "@/content/pages";

export const metadata: Metadata = articleMetadata("commission");

export default function Page() {
  return (
    <ArticlePage id="commission">
      <DeliveryAppCommissionCost />
    </ArticlePage>
  );
}
