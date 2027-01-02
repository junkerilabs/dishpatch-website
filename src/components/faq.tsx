import { OpenLinkedQuestion } from "./open-linked-question";

export type FaqItem = {
  /** The question's own link on the page: #id. */
  id: string;
  question: string;
  answer: string;
};

/**
 * Questions and answers. Each is a <details>: it opens with a click, Enter or
 * Space, and its answer is in the page without script. The schema.org
 * attributes let search engines read the list as questions and answers.
 */
export function Faq({
  items,
  openFirst = false,
}: {
  items: FaqItem[];
  openFirst?: boolean;
}) {
  return (
    <div className="faq" itemScope itemType="https://schema.org/FAQPage">
      <OpenLinkedQuestion />
      {items.map(({ id, question, answer }, index) => (
        <details
          key={id}
          id={id}
          open={openFirst && index === 0}
          itemScope
          itemProp="mainEntity"
          itemType="https://schema.org/Question"
          className="scroll-mt-4"
        >
          <summary>
            <h3 itemProp="name" className="text-[1.125rem] font-bold">
              {question}
            </h3>
          </summary>
          <div
            itemScope
            itemProp="acceptedAnswer"
            itemType="https://schema.org/Answer"
            className="max-w-[62ch] pr-10 pb-[1.125rem] text-ink2"
          >
            <p itemProp="text">{answer}</p>
            <p className="mt-2 text-[0.875rem]">
              <a
                href={`#${id}`}
                className="font-semibold underline underline-offset-[3px]"
              >
                Link to this question
              </a>
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
