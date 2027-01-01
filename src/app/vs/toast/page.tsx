import type { Metadata } from "next";
import { ComparisonPage } from "@/components/vs/comparison-page";
import { comparisonMetadata } from "@/content/pages";

export const metadata: Metadata = comparisonMetadata("toast");

export default function Page() {
  return <ComparisonPage id="toast" />;
}
