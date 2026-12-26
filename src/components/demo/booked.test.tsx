import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SITE_NAME } from "@/content/site";
import { recallBooking, rememberBooking } from "@/lib/booking";
import { calendarFile } from "@/lib/calendar-file";
import { Booked } from "./booked";

const START = "2026-12-29T19:00:00.000Z";

describe("Booked", () => {
  it("shows the day, time and time zone of the booking just made", async () => {
    render(<Booked recall={() => START} />);
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Tuesday, December 29 at 2:00 pm Eastern",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    expect(
      screen.getByText("The call takes about 20 minutes."),
    ).toBeInTheDocument();
  });

  it("opened by itself, points to Book a demo", () => {
    render(<Booked recall={() => null} />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "No call is booked from this page yet",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Book a demo" })).toHaveAttribute(
      "href",
      "/demo",
    );
    expect(screen.queryByText("Booked")).toBeNull();
    expect(screen.queryByRole("link", { name: "Add to calendar" })).toBeNull();
  });

  it("“Add to calendar” is a standard calendar file for that time", async () => {
    render(<Booked recall={() => START} />);
    const link = await screen.findByRole("link", { name: "Add to calendar" });
    expect(link).toHaveAttribute(
      "download",
      `${SITE_NAME.toLowerCase()}-demo-call.ics`,
    );
    const file = decodeURIComponent(
      (link.getAttribute("href") as string).split(",")[1],
    );
    expect(file).toContain("DTSTART:20261229T190000Z");
    expect(file).toContain("DTEND:20261229T192000Z");
    expect(file).toContain(`SUMMARY:${SITE_NAME} demo call`);
    // The same file the calendar function makes, apart from the moment it was made.
    const made = file.match(/DTSTAMP:(\d{8}T\d{6}Z)/)?.[1] as string;
    const now = new Date(
      made.replace(
        /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
        "$1-$2-$3T$4:$5:$6Z",
      ),
    );
    expect(file).toBe(
      calendarFile({
        start: START,
        minutes: 20,
        title: `${SITE_NAME} demo call`,
        description: `A 20-minute video call about ${SITE_NAME}. Bring your menu and your questions.`,
        now,
      }),
    );
  });

  it("does not claim an invitation was sent, or offer to change the time, while nothing sends one", async () => {
    render(<Booked recall={() => START} />);
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByText(/We sent the video link/)).toBeNull();
    expect(screen.queryByRole("link", { name: "Change the time" })).toBeNull();
  });

  it("says so, and offers to change the time, once the submit is connected", async () => {
    render(<Booked recall={() => START} invitationSent />);
    expect(
      await screen.findByText(
        "We sent the video link and a calendar invitation to the email address you gave. The call takes about 20 minutes.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Change the time" }),
    ).toHaveAttribute("href", "/demo");
  });
});

describe("remembering the booking for the next page", () => {
  it("keeps only the time, in the tab's own storage", () => {
    window.sessionStorage.clear();
    expect(recallBooking()).toBeNull();
    rememberBooking(START);
    expect(recallBooking()).toBe(START);
    expect(window.sessionStorage).toHaveLength(1);
    expect(Object.values({ ...window.sessionStorage })).toEqual([START]);
    expect(window.localStorage).toHaveLength(0);
  });

  it("ignores a stored value that is not a time", () => {
    window.sessionStorage.setItem("dishpatch-demo-booked", "not a time");
    expect(recallBooking()).toBeNull();
    window.sessionStorage.clear();
  });
});
