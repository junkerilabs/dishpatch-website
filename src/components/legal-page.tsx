import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { dayInWords } from "@/content/articles";
import type { PageId } from "@/content/pages";
import { LEGAL_UPDATED } from "@/content/site";
import { pageData } from "@/content/structured-data";

/** A page of terms: its title, the day it was last changed, and the text. */
export function LegalPage({
  id,
  title,
  lead,
  children,
}: {
  id: PageId;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={pageData(id, title)} />
      <Header />
      <main
        id="main"
        className="wrap pt-[clamp(1.75rem,5vw,4rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]"
      >
        <h1 className="d h1">{title}</h1>
        <p className="lead mt-4 max-w-[38em]">{lead}</p>
        <p className="mt-4 text-[0.9375rem] text-mut">
          Last updated{" "}
          <time dateTime={LEGAL_UPDATED}>{dayInWords(LEGAL_UPDATED)}</time>
        </p>
        <div className="prose mt-8">{children}</div>
      </main>
    </>
  );
}

/** The address to write to, as a link, inside a sentence. */
export function MailLink({ email }: { email: string }) {
  return <a href={`mailto:${email}`}>{email}</a>;
}
