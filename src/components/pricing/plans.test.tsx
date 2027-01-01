import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { INCLUDED } from "@/content/included";
import { demoHrefFor } from "@/content/site";
import { InEveryPlan } from "./in-every-plan";
import { Plans } from "./plans";

const box = (container: HTMLElement, plan: string) =>
  container.querySelector(`[data-plan="${plan}"]`) as HTMLElement;

describe("Plans", () => {
  it("Pay per order: $0 a month, $1.00 per card order, $500 set-up", () => {
    const { container } = render(<Plans demoHref={null} />);
    const payPerOrder = box(container, "payPerOrder");
    expect(
      within(payPerOrder).getByRole("heading", { level: 2 }),
    ).toHaveTextContent("Pay per order");
    const figures = within(payPerOrder)
      .getAllByRole("term")
      .map(
        (term) =>
          `${term.textContent}: ${term.nextElementSibling?.textContent}`,
      );
    expect(figures).toEqual([
      "a month: $0",
      "per card order: $1.00",
      "set-up, once: $500",
      "card processing: 2.9% + 30¢",
    ]);
  });

  it("Monthly: $99 a month with no set-up fee", () => {
    const { container } = render(<Plans demoHref={null} />);
    const monthly = box(container, "monthly");
    expect(monthly).toHaveTextContent("Monthly$99 a month");
    expect(monthly).toHaveTextContent("No set-up fee");
    expect(monthly).toHaveTextContent(
      "Billed each month. Stop whenever you like.",
    );
  });

  it("Annual: $79 a month, $948 up front, $240 less a year, no set-up fee", () => {
    const { container } = render(<Plans demoHref={null} />);
    const annual = box(container, "annual");
    expect(annual).toHaveTextContent("Annual$79 a month");
    expect(annual).toHaveTextContent("One year paid up front: $948.");
    expect(annual).toHaveTextContent("$240 less a year than paying monthly");
    expect(annual).toHaveTextContent("No set-up fee");
  });

  it("every plan box lists “2.9% + 30¢ card processing”", () => {
    const { container } = render(<Plans demoHref={null} />);
    expect(box(container, "payPerOrder")).toHaveTextContent(
      "card processing2.9% + 30¢",
    );
    expect(box(container, "monthly")).toHaveTextContent(
      "2.9% + 30¢ card processing",
    );
    expect(box(container, "annual")).toHaveTextContent(
      "2.9% + 30¢ card processing",
    );
  });

  it("says prices are for one location and that the guest pays the $1.00", () => {
    render(<Plans demoHref={null} />);
    expect(
      screen.getByText(/^Prices are for one location\./),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /The \$1\.00 is added to the guest’s bill as a service fee on card orders\./,
      ),
    ).toBeInTheDocument();
  });

  it("a changed price shows in every box that uses it, sums included", () => {
    const { container } = render(
      <Plans
        demoHref={null}
        plans={{ monthly: 17900, annual: 14900 }}
        orderFeeCents={125}
        setup={{ payPerOrder: 0, monthly: 12900, annual: 12900 }}
        processingLabel="3.1% + 35¢"
      />,
    );
    const payPerOrder = box(container, "payPerOrder");
    expect(payPerOrder).toHaveTextContent("per card order$1.25");
    expect(payPerOrder).toHaveTextContent(
      "The $1.25 is added to the guest’s bill",
    );
    expect(payPerOrder).toHaveTextContent("3.1% + 35¢");
    const monthly = box(container, "monthly");
    expect(monthly).toHaveTextContent("$179 a month");
    expect(monthly).toHaveTextContent("$129 set-up, once");
    expect(monthly).toHaveTextContent("3.1% + 35¢ card processing");
    const annual = box(container, "annual");
    expect(annual).toHaveTextContent("$149 a month");
    expect(annual).toHaveTextContent("One year paid up front: $1,788.");
    expect(annual).toHaveTextContent("$360 less a year than paying monthly");
    expect(annual).toHaveTextContent("$129 set-up, once");
    // None of the old numbers is left behind.
    expect(container.textContent).not.toMatch(
      /\$79|\$948|\$240|\$99|\$500|\$1\.00|2\.9%/,
    );
  });

  it("every plan button leads to Book a demo and carries its plan", () => {
    render(<Plans demoHref="/demo" />);
    expect(
      screen.getByRole("link", { name: "Start on Pay per order" }),
    ).toHaveAttribute("href", "/demo?plan=pay-per-order");
    expect(
      screen.getByRole("link", { name: "Choose Monthly" }),
    ).toHaveAttribute("href", "/demo?plan=monthly");
    expect(screen.getByRole("link", { name: "Choose Annual" })).toHaveAttribute(
      "href",
      "/demo?plan=annual",
    );
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });

  it("shows no plan button while Book a demo does not exist", () => {
    render(<Plans demoHref={null} />);
    expect(screen.queryByRole("link")).toBeNull();
    expect(demoHrefFor("annual", null)).toBeNull();
  });

  it("offers no free trial and no sign-up", () => {
    const { container } = render(<Plans demoHref="/demo" />);
    expect(container.textContent).not.toMatch(
      /free trial|sign up|sign-up|get started free|try it free/i,
    );
  });
});

describe("InEveryPlan", () => {
  it("shows the same included list as the home page", () => {
    render(<InEveryPlan />);
    expect(
      screen.getByRole("heading", { level: 2, name: "In every plan" }),
    ).toBeInTheDocument();
    for (const { group, items } of INCLUDED) {
      expect(
        screen.getAllByRole("heading", { level: 3, name: group }).length,
      ).toBeGreaterThan(0);
      for (const { text } of items)
        expect(screen.getAllByText(text).length).toBeGreaterThan(0);
    }
  });
});
