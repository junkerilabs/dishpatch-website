import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HOME_FAQ } from "@/content/home-faq";
import { pricingFaq } from "@/content/pricing-faq";
import { AboutTheBill } from "./about-the-bill";

describe("the questions about the bill", () => {
  it("has six questions, with the decided prices inside them", () => {
    const questions = pricingFaq().map((item) => item.question);
    expect(questions).toEqual([
      "Who pays the $1.00 order fee?",
      "Can I start on Pay per order and switch later?",
      "What does the $500 set-up fee cover?",
      "How do I get an account?",
      "I have several locations. What do I pay?",
      "When do I get the money from card orders?",
    ]);
  });

  it("takes its prices from the shared prices: a changed price changes the questions", () => {
    const questions = pricingFaq({
      orderFeeCents: 125,
      setup: { payPerOrder: 14900, monthly: 0, annual: 0 },
    }).map((item) => item.question);
    expect(questions).toContain("Who pays the $1.25 order fee?");
    expect(questions).toContain("What does the $149 set-up fee cover?");
    expect(questions.join(" ")).not.toMatch(/\$1\.00|\$500/);
  });

  it("says which plans have a set-up fee, whichever they are", () => {
    const answer = (setup: Parameters<typeof pricingFaq>[0]) =>
      pricingFaq(setup).find((item) => item.id === "faq-set-up-fee")?.answer;
    expect(answer({})).toContain(
      "It is charged once, on Pay per order. The same work is done on Monthly and Annual, with no set-up fee.",
    );
    expect(
      answer({ setup: { payPerOrder: 0, monthly: 9900, annual: 9900 } }),
    ).toContain(
      "It is charged once, on Monthly and Annual. The same work is done on Pay per order, with no set-up fee.",
    );
  });

  it("gives every question an id that no home page question uses", () => {
    const ids = pricingFaq().map((item) => item.id);
    expect(new Set(ids).size).toBe(6);
    for (const id of ids) {
      expect(id).toMatch(/^faq-[a-z-]+$/);
      expect(HOME_FAQ.map((item) => item.id)).not.toContain(id);
    }
  });

  it("offers no self sign-up and no address that does not exist", () => {
    const account = pricingFaq().find((item) => item.id === "faq-get-account");
    expect(account?.answer).toMatch(
      /^Book a call\. There is no self sign-up form/,
    );
    expect(account?.answer).not.toMatch(/write to us/i);
  });
});

describe("AboutTheBill", () => {
  it("shows the heading and the six questions, the first one open", () => {
    const { container } = render(<AboutTheBill />);
    expect(
      screen.getByRole("heading", { level: 2, name: "About the bill" }),
    ).toBeInTheDocument();
    const questions = [...container.querySelectorAll("details")];
    expect(questions).toHaveLength(6);
    expect(questions.map((question) => question.open)).toEqual([
      true,
      false,
      false,
      false,
      false,
      false,
    ]);
    expect(questions[0].querySelector("summary")).toHaveTextContent(
      "Who pays the $1.00 order fee?",
    );
  });

  it("keeps every answer in the page, so it reads without script", () => {
    const { container } = render(<AboutTheBill />);
    for (const { answer } of pricingFaq())
      expect(container).toHaveTextContent(answer);
  });

  it("links to the comparison section of the home page", () => {
    render(<AboutTheBill />);
    expect(
      screen.getByRole("link", { name: "See the comparison" }),
    ).toHaveAttribute("href", "/#cost");
  });
});
