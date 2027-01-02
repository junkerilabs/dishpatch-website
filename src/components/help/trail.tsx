import Link from "next/link";
import { topicPath } from "@/content/help";
import { TOPICS, type TopicId } from "@/content/help/types";

/** The way back: to the help center, and from an article to its topic. */
export function Trail({ topic }: { topic?: TopicId }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex list-none flex-wrap items-center gap-x-2 p-0">
        <li>
          <Link href="/help" className="more">
            Help center
          </Link>
        </li>
        {topic && (
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="text-mut">
              /
            </span>
            <Link href={topicPath(topic)} className="more">
              {TOPICS[topic].name}
            </Link>
          </li>
        )}
      </ol>
    </nav>
  );
}
