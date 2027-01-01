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
          className="border-t border-line py-[clamp(20px,2.4vw,30px)] last:border-b"
        >
          <Heading className="d text-[clamp(22px,2.2vw,28px)]">
            <Link
              href={articlePath(article)}
              className="no-underline hover:underline"
            >
              {article.title}
            </Link>
          </Heading>
          <p className="mt-2 max-w-[44em] text-ink2">{article.description}</p>
          <p className="mt-2 text-[14px] text-mut">
            <time dateTime={article.published}>
              {dayInWords(article.published)}
            </time>
          </p>
        </li>
      ))}
    </ul>
  );
}
