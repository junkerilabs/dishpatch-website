import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SITE_NAME } from "@/content/site";
import { typedNumber } from "./calculator";
import { Comparison } from "./comparison";
import { PlanCards } from "./plan-cards";

const plan = (container: HTMLElement, id: string) =>
  container.querySelector(`[data-plan="${id}"]`) as HTMLElement;
const column = (container: HTMLElement, id: string) =>
  container.querySelector(`[data-column="${id}"]`) as HTMLElement;

describe("the plans at the top of the cost section", () => {
  it("show each price, fee and set-up with nothing to click", () => {
    const { container } = render(<Comparison />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: `What ${SITE_NAME} costs`,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^Prices are for one location\./),
    ).toBeInTheDocument();
    expect(plan(container, "payPerOrder")).toHaveTextContent(
      "Pay per order$0 a monthYour guest pays a $1.00 service fee on a card order$500 set-up, onceNo contract",
    );
    expect(plan(container, "monthly")).toHaveTextContent(
      "MonthlyEarly adopter price$149 a month$199 a month after the early adopter offer ends. Early adopters keep $149 for as long as they stay.No order fee for you or your guestsNo set-up feeBilled each month.",
    );
    expect(plan(container, "annual")).toBeNull();
  });

  it("each leads to Book a demo with its plan, and to nothing while that page is missing", () => {
    const { unmount } = render(<PlanCards demoHref="/demo" />);
    expect(
      screen.getByRole("link", { name: "Choose Monthly" }),
    ).toHaveAttribute("href", "/demo?plan=monthly");
    unmount();
    render(<PlanCards demoHref={null} />);
    expect(screen.queryByRole("link", { name: /^Choose/ })).toBeNull();
  });
});

describe("the calculator", () => {
  it("opens on 300 orders of $40 at 25% commission and no ads", () => {
    const { container } = render(<Comparison />);
    expect(screen.getByLabelText("Orders a month")).toHaveValue(300);
    expect(screen.getByLabelText("Average order ($)")).toHaveValue(40);
    expect(screen.getByRole("radio", { name: "25%" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "None" })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent(
      "At 25% marketplace commission and a $40 order, the Monthly plan at the early adopter price of $149 pays for itself in about 18 orders a month. At 300 orders it leaves you $2,413 more each month than the marketplace.",
    );
    expect(column(container, "monthly")).toHaveTextContent(
      "Plan$149Share of sales$0Card processing$438You pay in a month$587Guests pay in fees$0Set-up, once$0",
    );
    expect(column(container, "payPerOrder")).toHaveTextContent(
      "Plan$0Share of sales$0Card processing$438You pay in a month$438Guests pay in fees$300Set-up, once$500",
    );
    expect(column(container, "competitor")).toHaveTextContent(
      "Plan$249Share of sales$600Card processing$438You pay in a month$1,287Guests pay in fees$600",
    );
    expect(column(container, "marketplace")).toHaveTextContent(
      "Commission and ads$3,000Card processingin the commissionYou pay in a month$3,000Guests pay in feesset by the app",
    );
  });

  it("works every column out again when the month changes, and keeps plan and set-up in view", async () => {
    const user = userEvent.setup();
    const { container } = render(<Comparison />);
    const orders = screen.getByLabelText("Orders a month");
    await user.clear(orders);
    await user.type(orders, "100");
    const order = screen.getByLabelText("Average order ($)");
    await user.clear(order);
    await user.type(order, "20");
    await user.click(screen.getByRole("radio", { name: "15%" }));
    await user.click(screen.getByRole("radio", { name: "5%" }));

    const pays = (id: string) =>
      within(column(container, id)).getByText("You pay in a month")
        .nextElementSibling?.textContent;
    // $0.88 card processing on $20.
    expect(pays("monthly")).toBe("$237");
    expect(pays("payPerOrder")).toBe("$88");
    expect(pays("competitor")).toBe("$437");
    expect(pays("marketplace")).toBe("$400");
    expect(column(container, "monthly")).toHaveTextContent("Plan$149");
    expect(column(container, "payPerOrder")).toHaveTextContent(
      "Set-up, once$500",
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "At 15% marketplace commission, 5% on ads and a $20 order, the Monthly plan at the early adopter price of $149 pays for itself in about 48 orders a month. At 100 orders it leaves you $163 more each month than the marketplace.",
    );
  });

  it("does not promise more when the month is too small for the plan", async () => {
    const user = userEvent.setup();
    render(<Comparison />);
    const orders = screen.getByLabelText("Orders a month");
    await user.clear(orders);
    await user.type(orders, "5");
    expect(screen.getByRole("status")).toHaveTextContent(
      /in about 18 orders a month\.$/,
    );
  });

  it("reads a silly number as the nearest sensible one, and an empty box as the last number", () => {
    expect(typedNumber("", 0, 20000, 300)).toBe(300);
    expect(typedNumber("-5", 0, 20000, 300)).toBe(0);
    expect(typedNumber("1e9", 0, 20000, 300)).toBe(20000);
    expect(typedNumber("38.5", 1, 500, 300)).toBe(38.5);
  });

  it("counts on with the last number while a box is empty, and shows it again after", async () => {
    const user = userEvent.setup();
    render(<Comparison />);
    const status = screen.getByRole("status");
    const order = screen.getByLabelText("Average order ($)");
    const before = status.textContent;
    await user.clear(order);
    expect(order).toHaveValue(null);
    expect(status).toHaveTextContent(before ?? "");
    await user.tab();
    expect(order).not.toHaveValue(null);
    expect(status).toHaveTextContent(before ?? "");
  });

  it("shows the number it counts with after one outside the limits", async () => {
    const user = userEvent.setup();
    render(<Comparison />);
    const order = screen.getByLabelText("Average order ($)");
    await user.clear(order);
    await user.type(order, "0");
    await user.tab();
    expect(order).toHaveValue(1);
    expect(screen.getByRole("status")).toHaveTextContent("a $1 order");
  });

  it("names no marketplace and no competitor, and says when the competitor's price was read", () => {
    const { container } = render(<Comparison />);
    expect(container.textContent).not.toMatch(
      /doordash|uber|grubhub|postmates|seamless|skip|deliveroo|owner\.com|chownow|toast/i,
    );
    expect(container).toHaveTextContent(
      "at its published price on January 1, 2027",
    );
    expect(
      screen.getByText(/A marketplace also brings new guests and drivers/),
    ).toBeInTheDocument();
  });
});
