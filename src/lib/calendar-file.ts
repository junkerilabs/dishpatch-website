// The "Add to calendar" file: a standard iCalendar (.ics) event.
// Times are written in UTC, so every calendar shows the call at the right
// time in its owner's own time zone, on either side of a clock change.

import { SITE_NAME } from "@/content/site";

const stamp = (instant: Date) =>
  instant
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");

/** Escapes text for an iCalendar value. */
const text = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n?|\n/g, "\\n");

/**
 * Splits a line longer than the 75 bytes a calendar may expect (RFC 5545,
 * 3.1). Each further part starts with a space, and no character is cut in two.
 */
function fold(line: string): string {
  const parts: string[] = [];
  let part = "";
  let bytes = 0;
  for (const character of line) {
    const size = new TextEncoder().encode(character).length;
    if (bytes + size > 75) {
      parts.push(part);
      part = " ";
      bytes = 1;
    }
    part += character;
    bytes += size;
  }
  return [...parts, part].join("\r\n");
}

export type CalendarEvent = {
  /** The instant the call starts, as an ISO string. */
  start: string;
  minutes: number;
  title: string;
  description: string;
  /** When the file is made. A parameter so tests get the same file every time. */
  now?: Date;
};

export function calendarFile({
  start,
  minutes,
  title,
  description,
  now = new Date(),
}: CalendarEvent): string {
  const begins = new Date(start);
  if (Number.isNaN(begins.getTime())) throw new Error(`Not a time: ${start}`);
  const ends = new Date(begins.getTime() + minutes * 60_000);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${SITE_NAME}//Demo call//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:demo-${stamp(begins)}@${SITE_NAME.toLowerCase()}`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART:${stamp(begins)}`,
    `DTEND:${stamp(ends)}`,
    `SUMMARY:${text(title)}`,
    `DESCRIPTION:${text(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n");
}

/** The file as an address a download link can point at. */
export const calendarFileHref = (event: CalendarEvent) =>
  `data:text/calendar;charset=utf-8,${encodeURIComponent(calendarFile(event))}`;
