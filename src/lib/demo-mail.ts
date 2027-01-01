// The mail that "Book a demo" opens in the owner's own mail app: the form's
// questions, ready to be answered. It works with no server and no calendar.
import { ORDERS_TODAY_CHOICES, PLAN_UNSURE } from "@/content/demo-form";
import { CONTACT_EMAIL, SITE_NAME } from "@/content/site";
import { BOOKING_TIME_ZONE_NAME } from "./booking";

/** What to write, in the order the mail asks it. The page lists the same. */
export const DEMO_QUESTIONS = [
  "Your name",
  "Restaurant name",
  "Best email to reach you",
  "Mobile number (optional)",
  `Online orders today (${ORDERS_TODAY_CHOICES.join(" / ")})`,
] as const;

export const DEMO_TIMES_QUESTION = `Days and times that suit you (${BOOKING_TIME_ZONE_NAME} time)`;

/** The address that opens the mail. A plan is named only when one was chosen. */
export function demoMailHref(
  plan: string = PLAN_UNSURE,
  email: string = CONTACT_EMAIL,
): string {
  const lines = [
    `Hi ${SITE_NAME},`,
    "",
    "I would like to book a demo.",
    "",
    ...DEMO_QUESTIONS.map((question) => `${question}: `),
    ...(plan === PLAN_UNSURE ? [] : [`Plan: ${plan}`]),
    `${DEMO_TIMES_QUESTION}: `,
  ];
  const subject = encodeURIComponent("Book a demo");
  return `mailto:${email}?subject=${subject}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}
