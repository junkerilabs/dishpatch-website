"use client";

import { useEffect, useState } from "react";
import { ButtonLink, buttonClass } from "@/components/button";
import { CheckIcon } from "@/components/icons";
import { SITE_NAME } from "@/content/site";
import {
  BOOKING_SENDS_INVITATION,
  CALL_MINUTES,
  describeStart,
  recallBooking,
} from "@/lib/booking";
import { calendarFileHref } from "@/lib/calendar-file";

type BookedProps = {
  /** Reads the booking just made. A prop so tests can supply one. */
  recall?: () => string | null;
  /** Whether a video link and invitation were sent and the time can be changed. */
  invitationSent?: boolean;
};

/**
 * The confirmation: the booking the owner just made, or, when the page is
 * opened by itself, a pointer to Book a demo.
 */
export function Booked({
  recall = recallBooking,
  invitationSent = BOOKING_SENDS_INVITATION,
}: BookedProps) {
  const [start, setStart] = useState<string | null>(null);
  useEffect(() => {
    setStart(recall());
  }, [recall]);

  if (!start)
    return (
      <>
        <h1 className="d h1 max-w-[16em]">
          No call is booked from this page yet
        </h1>
        <p className="lead mt-4 max-w-[36em]">
          This page shows your call right after you book it. You can ask for one
          on the Book a demo page.
        </p>
        <p className="mt-[1.375rem]">
          <ButtonLink href="/demo" variant="primary" size="lg">
            Book a demo
          </ButtonLink>
        </p>
      </>
    );

  return (
    <>
      <p className="inline-flex items-center gap-2 font-bold text-oktx">
        <CheckIcon />
        Booked
      </p>
      <h1 className="d h1 mt-[0.625rem] max-w-[16em]">
        {describeStart(start)}
      </h1>
      <p className="lead mt-4 max-w-[36em]">
        {invitationSent &&
          "We sent the video link and a calendar invitation to the email address you gave. "}
        The call takes about {CALL_MINUTES} minutes.
      </p>
      <p className="mt-[1.375rem] flex flex-wrap gap-2">
        <a
          className={buttonClass("ink", "lg")}
          download={`${SITE_NAME.toLowerCase()}-demo-call.ics`}
          href={calendarFileHref({
            start,
            minutes: CALL_MINUTES,
            title: `${SITE_NAME} demo call`,
            description: `A ${CALL_MINUTES}-minute video call about ${SITE_NAME}. Bring your menu and your questions.`,
          })}
        >
          Add to calendar
        </a>
        {invitationSent && (
          <ButtonLink href="/demo" variant="outline" size="lg">
            Change the time
          </ButtonLink>
        )}
      </p>
    </>
  );
}
