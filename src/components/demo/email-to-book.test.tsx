import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CONTACT_EMAIL } from "@/content/site";
import { DEMO_QUESTIONS } from "@/lib/demo-mail";
import { EmailToBook } from "./email-to-book";

/** The subject and body of the mail the button opens. */
function mail() {
  const href = screen
    .getByRole("link", { name: "Email us to book" })
    .getAttribute("href") as string;
  const url = new URL(href);
  return {
    to: url.pathname,
    // Mail apps do not read "+" as a space, so none may stand for one.
    raw: url.search,
    subject: url.searchParams.get("subject"),
    body: url.searchParams.get("body") as string,
  };
}

describe("EmailToBook", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("opens a mail to the contact address with every question in it", () => {
    render(<EmailToBook />);
    const { to, raw, subject, body } = mail();
    expect(to).toBe(CONTACT_EMAIL);
    expect(subject).toBe("Book a demo");
    expect(raw).not.toContain("+");
    expect(DEMO_QUESTIONS).toHaveLength(5);
    for (const question of DEMO_QUESTIONS)
      expect(body).toContain(`\r\n${question}: `);
    expect(body).toContain("Days and times that suit you (Eastern time): ");
    expect(body).not.toContain("Plan:");
  });

  it("names the plan whose button led here", () => {
    window.history.replaceState(null, "", "/demo?plan=monthly");
    render(<EmailToBook />);
    expect(mail().body).toContain("\r\nPlan: Monthly\r\n");
  });

  it("shows the address and the questions for a computer with no mail app", () => {
    render(<EmailToBook />);
    expect(screen.getByRole("link", { name: CONTACT_EMAIL })).toHaveAttribute(
      "href",
      `mailto:${CONTACT_EMAIL}`,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
  });
});
