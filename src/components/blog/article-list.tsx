import Link from "next/link";
import { type Article, articlePath, dayInWords } from "@/content/articles";

/** Articles as a list: title, what it is about, and its day. */
export function ArticleList({
  articles,
  level = 2,
}: {
  articles: readonly Article[];
  level?: 2 | 3;
}) {
  const Heading = `h${level}` as const;
  return (
    <ul className="grid list-none gap-0 p-0">
      {articles.map((article) => (
        <li
          key={article.slug}
          className="border-t border-line py-[clamp(1.25rem,2.4vw,1.875rem)] last:border-b"
        >
          <Heading className="d text-[clamp(1.375rem,2.2vw,1.75rem)]">
            <Link
              href={articlePath(article)}
              className="no-underline hover:underline"
            >
              {article.title}
            </Link>
          </Heading>
          <p className="mt-2 max-w-[44em] text-ink2">{article.description}</p>
          <p className="mt-2 text-[0.875rem] text-mut">
            <time dateTime={article.published}>
              {dayInWords(article.published)}
            </time>
          </p>
        </li>
      ))}
    </ul>
  );
}
