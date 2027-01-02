// @vitest-environment node

import { describe, expect, it } from "vitest";
import { SITE_NAME } from "@/content/site";
import { BOOKING_TIME_ZONE, zonedTimeToUtc } from "./booking";
import { calendarFile, calendarFileHref } from "./calendar-file";

const event = {
  start: "2026-12-29T19:00:00.000Z",
  minutes: 20,
  title: `${SITE_NAME} demo call`,
  description: "A 20-minute video call; bring your menu, and your questions.",
  now: new Date("2026-12-24T06:00:00.000Z"),
};

const value = (file: string, key: string) =>
  file
    .split("\r\n")
    .find((line) => line.startsWith(`${key}:`))
    ?.slice(key.length + 1);

/** What a calendar set to a time zone would show for a UTC stamp such as 20261229T190000Z. */
function shownIn(stampUtc: string, timeZone: string) {
  const iso = stampUtc.replace(
    /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
    "$1-$2-$3T$4:$5:$6Z",
  );
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

describe("calendarFile", () => {
  it("is a standard calendar file with one event", () => {
    const file = calendarFile(event);
    expect(file.split("\r\n")).toEqual([
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      `PRODID:-//${SITE_NAME}//Demo call//EN`,
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:demo-20261229T190000Z@${SITE_NAME.toLowerCase()}`,
      "DTSTAMP:20261224T060000Z",
      "DTSTART:20261229T190000Z",
      "DTEND:20261229T192000Z",
      `SUMMARY:${SITE_NAME} demo call`,
      "DESCRIPTION:A 20-minute video call\\; bring your menu\\, and your questions.",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ]);
  });

  it("ends every line with CRLF, as the standard asks", () => {
    const file = calendarFile(event);
    expect(file.endsWith("\r\n")).toBe(true);
    expect(file.replace(/\r\n/g, "")).not.toMatch(/[\r\n]/);
  });

  it("shows 2:00 pm to an owner in New York and 11:00 am to one in Los Angeles", () => {
    const start = value(calendarFile(event), "DTSTART") as string;
    expect(shownIn(start, "America/New_York")).toBe("Dec 29, 14:00");
    expect(shownIn(start, "America/Los_Angeles")).toBe("Dec 29, 11:00");
  });

  it("a 2:00 pm Eastern call stays at 2:00 pm on both sides of the clocks going forward", () => {
    for (const [date, utc] of [
      ["2027-03-12", "20270312T190000Z"], // Friday before: Eastern is UTC−5
      ["2027-03-15", "20270315T180000Z"], // Monday after: Eastern is UTC−4
    ]) {
      const start = zonedTimeToUtc(
        date,
        "14:00",
        BOOKING_TIME_ZONE,
      ).toISOString();
      const file = calendarFile({ ...event, start });
      expect(value(file, "DTSTART")).toBe(utc);
      expect(
        shownIn(value(file, "DTSTART") as string, "America/New_York"),
      ).toMatch(/14:00$/);
    }
  });

  it("a 2:00 pm Eastern call stays at 2:00 pm on both sides of the clocks going back", () => {
    for (const [date, utc] of [
      ["2027-11-05", "20271105T180000Z"],
      ["2027-11-08", "20271108T190000Z"],
    ]) {
      const start = zonedTimeToUtc(
        date,
        "14:00",
        BOOKING_TIME_ZONE,
      ).toISOString();
      const file = calendarFile({ ...event, start });
      expect(value(file, "DTSTART")).toBe(utc);
      expect(
        shownIn(value(file, "DTSTART") as string, "America/New_York"),
      ).toMatch(/14:00$/);
    }
  });

  it("is right where the owner's clocks change on another date than New York's", () => {
    // London changes on March 28, 2027; New York on March 14. In between they are four hours apart, not five.
    const start = zonedTimeToUtc(
      "2027-03-22",
      "14:00",
      BOOKING_TIME_ZONE,
    ).toISOString();
    const file = calendarFile({ ...event, start });
    expect(shownIn(value(file, "DTSTART") as string, "Europe/London")).toBe(
      "Mar 22, 18:00",
    );
  });

  it("ends the call after its length, across midnight too", () => {
    const file = calendarFile({ ...event, start: "2026-12-29T23:50:00.000Z" });
    expect(value(file, "DTEND")).toBe("20261230T001000Z");
  });

  it("refuses a start that is not a time", () => {
    expect(() => calendarFile({ ...event, start: "tomorrow" })).toThrow(
      "Not a time",
    );
  });

  it("splits a long line into parts of at most 75 bytes that join to the same text", () => {
    const description = "Crème brûlée, 20 minutes 🍮; ".repeat(12);
    const file = calendarFile({ ...event, description });
    const bytes = (line: string) => new TextEncoder().encode(line).length;
    for (const line of file.split("\r\n"))
      expect(bytes(line), line).toBeLessThanOrEqual(75);
    expect(value(file.replace(/\r\n /g, ""), "DESCRIPTION")).toBe(
      description.replace(/([,;])/g, "\\$1"),
    );
  });

  it("keeps any kind of line break inside the text", () => {
    const file = calendarFile({
      ...event,
      description: "one\r\ntwo\rthree\nfour",
    });
    expect(value(file, "DESCRIPTION")).toBe("one\\ntwo\\nthree\\nfour");
  });

  it("holds no personal detail", () => {
    expect(calendarFile(event)).not.toMatch(
      new RegExp(`@(?!${SITE_NAME.toLowerCase()})|ATTENDEE|ORGANIZER`),
    );
  });
});

describe("calendarFileHref", () => {
  it("is the same file as a download address", () => {
    const href = calendarFileHref(event);
    expect(href.startsWith("data:text/calendar;charset=utf-8,")).toBe(true);
    expect(decodeURIComponent(href.split(",")[1])).toBe(calendarFile(event));
  });
});
