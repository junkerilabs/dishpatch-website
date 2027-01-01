// Everything the "Book a demo" form needs from the outside world is in this
// file: the days and times on offer, and what happens on submit.
//
// NOT CONNECTED. The backend has no endpoint for bookings and Manish has not
// yet chosen where bookings go (a calendar tool, a form service or an email
// address; see DWEB-18). To connect it, replace the bodies of `getAvailability`
// and `submitBooking` and set BOOKINGS_OPEN, here and in
// src/app/demo/page.tsx. Nothing else on the site changes.
//
// Until then a booking can be made only in local development, where it goes
// nowhere on purpose. Outside local development the form is switched off, so a
// live site can never take a booking that reaches nobody.

/** True only under `next dev`. A built site has bookings switched off. */
export const BOOKINGS_OPEN = process.env.NODE_ENV === "development";

/** Calls are offered in this time zone, and the page says so. */
export const BOOKING_TIME_ZONE = "America/New_York";
export const BOOKING_TIME_ZONE_NAME = "Eastern";
export const CALL_MINUTES = 20;

export type Slot = {
  /** The time of day in the booking time zone, "14:00". */
  time: string;
  /** "2:00 pm" */
  label: string;
  /** The instant the call starts, as an ISO string in UTC. */
  start: string;
  /** Someone else has this time. It is shown, struck through, and cannot be picked. */
  taken: boolean;
};

export type BookingDay = {
  /** The calendar day in the booking time zone, "2026-12-29". */
  date: string;
  /** "Tue, Dec 29" */
  label: string;
  slots: Slot[];
};

export type BookingRequest = {
  name: string;
  restaurant: string;
  email: string;
  mobile: string;
  ordersToday: string;
  /** The plan whose button led here, or "Not sure yet". */
  plan: string;
  /** The chosen slot's `start`. */
  start: string;
};

export type BookingResult =
  | { ok: true; start: string }
  | { ok: false; reason: "not-connected" | "slot-taken" };

/** The instant a wall-clock time in a time zone happens. Handles daylight saving time. */
export function zonedTimeToUtc(
  date: string,
  time: string,
  timeZone: string,
): Date {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const wanted = Date.UTC(year, month - 1, day, hour, minute);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  });
  // Read what a guessed instant looks like on a clock in the zone, and correct
  // by the difference. Twice, because the offset itself can change in between.
  let guess = wanted;
  for (let pass = 0; pass < 2; pass++) {
    const shown = Object.fromEntries(
      parts
        .formatToParts(new Date(guess))
        .map((part) => [part.type, Number(part.value)]),
    );
    const seen = Date.UTC(
      shown.year,
      shown.month - 1,
      shown.day,
      shown.hour,
      shown.minute,
    );
    guess += wanted - seen;
  }
  return new Date(guess);
}

/** The calendar day an instant falls on in a time zone, "2026-12-29". */
export function dateInZone(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(instant);
}

const timeLabel = (time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
};

const dayLabel = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T12:00:00Z`));

// Example times for local development only. They stand in for a real calendar.
const EXAMPLE_TIMES = [
  "09:30",
  "10:00",
  "11:30",
  "14:00",
  "14:30",
  "15:30",
  "16:00",
  "16:30",
];
const exampleTaken = (date: string, index: number) =>
  (Number(date.slice(8)) + index * 3) % 4 === 0;

/**
 * The days and times an owner can pick.
 *
 * Not connected: with bookings switched off there is no calendar to read, so
 * this returns nothing rather than made-up times. In local development it
 * returns example times for the next five weekdays.
 */
export async function getAvailability(
  now: Date = new Date(),
  open: boolean = BOOKINGS_OPEN,
): Promise<BookingDay[]> {
  if (!open) return [];
  const days: BookingDay[] = [];
  const today = dateInZone(now, BOOKING_TIME_ZONE);
  const cursor = new Date(`${today}T12:00:00Z`);
  while (days.length < 5) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    const weekday = cursor.getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    const date = cursor.toISOString().slice(0, 10);
    days.push({
      date,
      label: dayLabel(date),
      slots: EXAMPLE_TIMES.map((time, index) => ({
        time,
        label: timeLabel(time),
        start: zonedTimeToUtc(date, time, BOOKING_TIME_ZONE).toISOString(),
        taken: exampleTaken(date, index),
      })),
    });
  }
  return days;
}

/**
 * Sends a booking.
 *
 * Not connected: outside local development it refuses. In local development it
 * accepts the booking and sends it nowhere, so the pages after it can be built
 * and tested.
 */
export async function submitBooking(
  request: BookingRequest,
  open: boolean = BOOKINGS_OPEN,
): Promise<BookingResult> {
  if (!open) return { ok: false, reason: "not-connected" };
  return { ok: true, start: request.start };
}

/** "Tuesday, December 29 at 2:00 pm Eastern" */
export function describeStart(start: string): string {
  const instant = new Date(start);
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone: BOOKING_TIME_ZONE,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(instant);
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: BOOKING_TIME_ZONE,
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
  }).format(instant);
  return `${day} at ${timeLabel(clock)} ${BOOKING_TIME_ZONE_NAME}`;
}

/**
 * Whether a booking also sends the owner a video link and a calendar
 * invitation, and can be changed afterwards. Nothing does that yet, so the
 * page after booking does not say so. Set this when the submit is connected.
 */
export const BOOKING_SENDS_INVITATION = false;

const BOOKED_KEY = "dishpatch-demo-booked";

/**
 * Remembers the booking just made for the page after it. Only the time is
 * kept, in this browser tab: nothing personal, and nothing in the address.
 */
export function rememberBooking(
  start: string,
  storage: Storage = window.sessionStorage,
) {
  storage.setItem(BOOKED_KEY, start);
}

/** The time of the booking just made in this tab, or null. */
export function recallBooking(
  storage: Storage = window.sessionStorage,
): string | null {
  const start = storage.getItem(BOOKED_KEY);
  return start && !Number.isNaN(new Date(start).getTime()) ? start : null;
}
