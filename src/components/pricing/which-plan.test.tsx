import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { volumeAnnouncement, WhichPlan } from "./which-plan";

const table = (orders: string) =>
  screen.getByRole("table", {
    name: `What each plan costs in a month at ${orders} card orders`,
  });

const rows = (orders: string) =>
  within(table(orders))
    .getAllByRole("row")
    .slice(1)
    .map((row) =>
      [...row.querySelectorAll("th, td")].map((cell) => cell.textContent),
    );

describe("WhichPlan", () => {
  it("offers 60, 150 and 400 card orders a month and opens on 150", () => {
    render(<WhichPlan />);
    const group = screen.getByRole("group", { name: "Card orders a month" });
    expect(
      within(group)
        .getAllByRole("radio")
        .map((radio) => [
          (radio as HTMLInputElement).labels?.[0].textContent,
          (radio as HTMLInputElement).checked,
        ]),
    ).toEqual([
      ["60", false],
      ["150", true],
      ["400", false],
    ]);
  });

  it("at 60 orders Pay per order is lowest", () => {
    render(<WhichPlan />);
    expect(rows("60")).toEqual([
      ["Pay per order · lowest", "$0.00", "$60.00", "$60.00"],
      ["Monthly", "$99.00", "$0.00", "$99.00"],
      ["Annual", "$79.00", "$0.00", "$79.00"],
    ]);
  });

  it("at 150 orders Annual is lowest", () => {
    render(<WhichPlan />);
    expect(rows("150")).toEqual([
      ["Pay per order", "$0.00", "$150.00", "$150.00"],
      ["Monthly", "$99.00", "$0.00", "$99.00"],
      ["Annual · lowest", "$79.00", "$0.00", "$79.00"],
    ]);
  });

  it("at 400 orders Annual is lowest", () => {
    render(<WhichPlan />);
    expect(rows("400")).toEqual([
      ["Pay per order", "$0.00", "$400.00", "$400.00"],
      ["Monthly", "$99.00", "$0.00", "$99.00"],
      ["Annual · lowest", "$79.00", "$0.00", "$79.00"],
    ]);
  });

  it("each table reads properly to a screen reader: a caption, column headers and row headers", () => {
    render(<WhichPlan />);
    for (const orders of ["60", "150", "400"]) {
      const headers = within(table(orders)).getAllByRole("columnheader");
      expect(headers.map((header) => header.textContent)).toEqual([
        `${orders} card orders a month`,
        "You pay us",
        "Your guests pay in fees",
        "Together",
      ]);
      for (const header of headers)
        expect(header).toHaveAttribute("scope", "col");
      const rowHeaders = within(table(orders)).getAllByRole("rowheader");
      expect(rowHeaders).toHaveLength(3);
      for (const header of rowHeaders)
        expect(header).toHaveAttribute("scope", "row");
    }
  });

  it("puts the worked-out sentence under each table", () => {
    render(<WhichPlan />);
    expect(table("60").parentElement).toHaveTextContent(
      "At this volume Pay per order costs least each month, and your guests pay all of it.",
    );
    expect(table("150").parentElement).toHaveTextContent(
      "once the $150 your guests would pay in fees is counted",
    );
    expect(table("400").parentElement).toHaveTextContent(
      "once the $400 your guests would pay in fees is counted",
    );
  });

  it("says set-up is not in the sums, that card processing may apply, and where a flat plan passes Pay per order", () => {
    render(<WhichPlan />);
    expect(
      screen.getByText(
        "Additional card processing fees may apply. The $500 set-up fee on Pay per order is paid once and is not in these sums. A flat plan passes Pay per order at 99 card orders a month on Monthly and 79 on Annual.",
      ),
    ).toBeInTheDocument();
  });

  it("leaves card processing out of the sums", () => {
    render(<WhichPlan />);
    for (const orders of ["60", "150", "400"])
      expect(table(orders)).not.toHaveTextContent(/processing|2\.9/);
  });

  it("the choice works with the keyboard and the result is announced", async () => {
    const user = userEvent.setup();
    render(<WhichPlan />);
    await user.tab();
    expect(screen.getByRole("radio", { name: "150" })).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("radio", { name: "60" })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent(
      "60 card orders a month. At this volume Pay per order costs least each month, and your guests pay all of it.",
    );
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByRole("radio", { name: "400" })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent(
      volumeAnnouncement(400),
    );
  });
});
