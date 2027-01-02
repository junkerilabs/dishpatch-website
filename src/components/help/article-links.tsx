import Link from "next/link";
import { articleBy, articlePath } from "@/content/help";

/** Articles as a plain list of questions. */
export function ArticleLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="grid list-none gap-0 p-0">
      {slugs.map((slug) => (
        <li key={slug} className="border-t border-line first:border-t-0">
          <Link
            href={articlePath(slug)}
            className="flex min-h-[3rem] items-center py-2 font-semibold no-underline hover:underline"
          >
            {articleBy(slug)?.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
