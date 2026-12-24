// @vitest-environment node
import { describe, expect, it } from "vitest";
import {
  type BookingRequest,
  dateInZone,
  describeStart,
  getAvailability,
  submitBooking,
  zonedTimeToUtc,
} from "./booking";

const NEW_YORK = "America/New_York";
const request: BookingRequest = {
  name: "Asha Gurung",
  restaurant: "Namche Kitchen",
  email: "asha@example.com",
  mobile: "555 010 0199",
  locations: "One",
  ordersToday: "Both",
  plan: "Annual",
  start: "2026-12-29T19:00:00.000Z",
  productNews: false,
};

describe("zonedTimeToUtc", () => {
  it("in winter Eastern time is five hours behind UTC", () => {
    expect(zonedTimeToUtc("2026-12-29", "14:00", NEW_YORK).toISOString()).toBe(
      "2026-12-29T19:00:00.000Z",
    );
  });

  it("in summer Eastern time is four hours behind UTC", () => {
    expect(zonedTimeToUtc("2027-07-06", "14:00", NEW_YORK).toISOString()).toBe(
      "2027-07-06T18:00:00.000Z",
    );
  });

  it("is right on both sides of the clocks going forward (March 14, 2027)", () => {
    expect(zonedTimeToUtc("2027-03-12", "09:30", NEW_YORK).toISOString()).toBe(
      "2027-03-12T14:30:00.000Z",
    );
    expect(zonedTimeToUtc("2027-03-15", "09:30", NEW_YORK).toISOString()).toBe(
      "2027-03-15T13:30:00.000Z",
    );
  });

  it("is right on both sides of the clocks going back (November 7, 2027)", () => {
    expect(zonedTimeToUtc("2027-11-05", "16:30", NEW_YORK).toISOString()).toBe(
      "2027-11-05T20:30:00.000Z",
    );
    expect(zonedTimeToUtc("2027-11-08", "16:30", NEW_YORK).toISOString()).toBe(
      "2027-11-08T21:30:00.000Z",
    );
  });
});

describe("dateInZone", () => {
  it("uses the day in the zone, not in UTC", () => {
    expect(dateInZone(new Date("2026-12-24T03:00:00Z"), NEW_YORK)).toBe(
      "2026-12-23",
    );
  });
});

describe("getAvailability", () => {
  const thursday = new Date("2026-12-24T15:00:00Z");

  it("returns nothing while bookings are switched off, rather than made-up times", async () => {
    expect(await getAvailability(thursday, false)).toEqual([]);
  });

  it("is switched off by default outside local development", async () => {
    expect(await getAvailability(thursday)).toEqual([]);
  });

  it("in local development offers the next five weekdays, never today and never a weekend", async () => {
    const days = await getAvailability(thursday, true);
    expect(days.map((day) => [day.date, day.label])).toEqual([
      ["2026-12-25", "Fri, Dec 25"],
      ["2026-12-28", "Mon, Dec 28"],
      ["2026-12-29", "Tue, Dec 29"],
      ["2026-12-30", "Wed, Dec 30"],
      ["2026-12-31", "Thu, Dec 31"],
    ]);
  });

  it("gives every time its label, its instant and whether it is taken", async () => {
    const [, , tuesday] = await getAvailability(thursday, true);
    expect(tuesday.slots.map((slot) => slot.label)).toEqual([
      "9:30 am",
      "10:00 am",
      "11:30 am",
      "2:00 pm",
      "2:30 pm",
      "3:30 pm",
      "4:00 pm",
      "4:30 pm",
    ]);
    const two = tuesday.slots.find((slot) => slot.time === "14:00");
    expect(two?.start).toBe("2026-12-29T19:00:00.000Z");
    for (const day of await getAvailability(thursday, true)) {
      expect(day.slots.some((slot) => slot.taken)).toBe(true);
      expect(day.slots.some((slot) => !slot.taken)).toBe(true);
    }
  });

  it("counts days in Eastern time: late evening UTC is still the same Eastern day", async () => {
    const lateWednesday = new Date("2026-12-24T03:30:00Z"); // 10:30 pm Wednesday in New York
    const days = await getAvailability(lateWednesday, true);
    expect(days[0].date).toBe("2026-12-24");
  });
});

describe("submitBooking", () => {
  it("is not connected: outside local development it refuses", async () => {
    expect(await submitBooking(request)).toEqual({
      ok: false,
      reason: "not-connected",
    });
    expect(await submitBooking(request, false)).toEqual({
      ok: false,
      reason: "not-connected",
    });
  });

  it("in local development it accepts and returns the booked time", async () => {
    expect(await submitBooking(request, true)).toEqual({
      ok: true,
      start: "2026-12-29T19:00:00.000Z",
    });
  });
});

describe("describeStart", () => {
  it("writes the day, time and time zone as the board does", () => {
    expect(describeStart("2026-12-29T19:00:00.000Z")).toBe(
      "Tuesday, December 29 at 2:00 pm Eastern",
    );
    expect(describeStart("2027-07-06T13:30:00.000Z")).toBe(
      "Tuesday, July 6 at 9:30 am Eastern",
    );
  });
});
