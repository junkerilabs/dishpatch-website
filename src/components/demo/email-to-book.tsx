"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/button";
import { planFromAddress } from "@/content/demo-form";
import { CONTACT_EMAIL } from "@/content/site";
import {
  DEMO_QUESTIONS,
  DEMO_TIMES_QUESTION,
  demoMailHref,
} from "@/lib/demo-mail";

/**
 * Stands where the form will be while there is no calendar to book into. The
 * button opens a mail with the form's questions in it. The address and the
 * questions are also on the page, for a computer with no mail app.
 */
export function EmailToBook() {
  const [href, setHref] = useState(() => demoMailHref());
  // The plan is in the address, which the built page cannot know.
  useEffect(() => {
    setHref(demoMailHref(planFromAddress(window.location.search)));
  }, []);

  return (
    <section
      aria-labelledby="booking-heading"
      className="grid min-w-0 flex-[1.1_1_26.25rem] gap-4 rounded-lg border border-line bg-card p-[clamp(1.125rem,2.8vw,2rem)]"
    >
      <h2 id="booking-heading" className="d text-[clamp(1.5rem,2.6vw,2rem)]">
        Book by email
      </h2>
      <p>
        The button opens an email with our questions in it. Fill in your answers
        and send it, and we write back to set the time.
      </p>
      <p>
        <a href={href} className={buttonClass("primary", "lg")}>
          Email us to book
        </a>
      </p>
      <div className="grid gap-3 border-t border-line pt-4">
        <p>
          Nothing opened? Write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold">
            {CONTACT_EMAIL}
          </a>{" "}
          yourself and tell us:
        </p>
        <ul className="grid list-disc gap-1 pl-5 text-[1rem] text-ink2">
          {[...DEMO_QUESTIONS, DEMO_TIMES_QUESTION].map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
