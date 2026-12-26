import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SITE_NAME } from "@/content/site";
import { announcement, COMBINATIONS, Comparison } from "./comparison";

const panels = (container: HTMLElement, a: number, b: number) => [
  ...container.querySelectorAll<HTMLElement>(`[data-a="${a}"][data-b="${b}"]`),
];

describe("Comparison", () => {
  it("is headed by the order amount from the shared prices", () => {
    render(<Comparison />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "What a $40 order leaves you",
      }),
    ).toBeInTheDocument();
  });

  it("opens on 25% commission with no ads", () => {
    render(<Comparison />);
    const commission = screen.getByRole("group", {
      name: "Commission you pay a marketplace",
    });
    expect(
      within(commission)
        .getAllByRole("radio")
        .map((radio) => [
          (radio as HTMLInputElement).labels?.[0].textContent,
          (radio as HTMLInputElement).checked,
        ]),
    ).toEqual([
      ["15%", false],
      ["25%", true],
      ["30%", false],
    ]);
    const ads = screen.getByRole("group", {
      name: "If you spend this on its ads and promotions",
    });
    expect(within(ads).getByRole("radio", { name: "None" })).toBeChecked();
    expect(within(ads).getAllByRole("radio")).toHaveLength(3);
  });

  it("the receipt for the owner's own site keeps $38.54 of $40.00", () => {
    render(<Comparison />);
    const receipt = screen
      .getByRole("heading", { level: 3, name: `On your ${SITE_NAME} site` })
      .closest("div") as HTMLElement;
    expect(receipt).toHaveTextContent("Food$40.00");
    expect(receipt).toHaveTextContent("Commission$0.00");
    expect(receipt).toHaveTextContent("Ads and promotions$0.00");
    expect(receipt).toHaveTextContent("Card processing−$1.46");
    expect(receipt).toHaveTextContent("You keep$38.54");
    expect(receipt).toHaveTextContent(
      "the guest also pays a $1.00 service fee",
    );
  });

  // [commission index, ads index, commission row, ads row, keeps, more]
  it.each([
    [
      0,
      0,
      "Commission, 15%−$6.00",
      "Ads and promotions$0.00",
      "$34.00",
      "$4.54",
    ],
    [
      0,
      1,
      "Commission, 15%−$6.00",
      "Ads and promotions, 5%−$2.00",
      "$32.00",
      "$6.54",
    ],
    [
      0,
      2,
      "Commission, 15%−$6.00",
      "Ads and promotions, 10%−$4.00",
      "$30.00",
      "$8.54",
    ],
    [
      1,
      0,
      "Commission, 25%−$10.00",
      "Ads and promotions$0.00",
      "$30.00",
      "$8.54",
    ],
    [
      1,
      1,
      "Commission, 25%−$10.00",
      "Ads and promotions, 5%−$2.00",
      "$28.00",
      "$10.54",
    ],
    [
      1,
      2,
      "Commission, 25%−$10.00",
      "Ads and promotions, 10%−$4.00",
      "$26.00",
      "$12.54",
    ],
    [
      2,
      0,
      "Commission, 30%−$12.00",
      "Ads and promotions$0.00",
      "$28.00",
      "$10.54",
    ],
    [
      2,
      1,
      "Commission, 30%−$12.00",
      "Ads and promotions, 5%−$2.00",
      "$26.00",
      "$12.54",
    ],
    [
      2,
      2,
      "Commission, 30%−$12.00",
      "Ads and promotions, 10%−$4.00",
      "$24.00",
      "$14.54",
    ],
  ])(
    "choice %i and %i shows the board's receipt and sentence",
    (a, b, commission, ads, keeps, more) => {
      const { container } = render(<Comparison />);
      const [sentence, receipt] = panels(container, a, b);
      expect(sentence).toHaveTextContent(
        `That is ${more} more from every $40 card order, on any ${SITE_NAME} plan.`,
      );
      expect(receipt).toHaveTextContent("On a marketplace app");
      expect(receipt).toHaveTextContent(commission);
      expect(receipt).toHaveTextContent(ads);
      expect(receipt).toHaveTextContent("Card processingin the commission");
      expect(receipt).toHaveTextContent(`You keep${keeps}`);
    },
  );

  it("has one sentence and one receipt for each of the nine pairs, all in the page without script", () => {
    const { container } = render(<Comparison />);
    expect(COMBINATIONS).toHaveLength(9);
    for (const { a, b } of COMBINATIONS)
      expect(panels(container, a, b)).toHaveLength(2);
  });

  it("says a marketplace also brings new guests and drivers", () => {
    render(<Comparison />);
    expect(
      screen.getByText(/A marketplace also brings new guests and drivers/),
    ).toBeInTheDocument();
  });

  it("names no marketplace", () => {
    const { container } = render(<Comparison />);
    expect(container.textContent).not.toMatch(
      /doordash|uber|grubhub|postmates|seamless|skip|deliveroo/i,
    );
  });

  it("the choices work with the keyboard and the result is announced", async () => {
    const user = userEvent.setup();
    render(<Comparison />);
    const status = screen.getByRole("status");
    expect(status).toBeEmptyDOMElement();

    await user.tab();
    expect(screen.getByRole("radio", { name: "25%" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "30%" })).toBeChecked();
    expect(status).toHaveTextContent(
      `At 30% commission and no ads and promotions, a marketplace app leaves you $28.00. Your ${SITE_NAME} site leaves you $38.54, which is $10.54 more.`,
    );

    await user.tab();
    expect(screen.getByRole("radio", { name: "None" })).toHaveFocus();
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByRole("radio", { name: "10%" })).toBeChecked();
    expect(status).toHaveTextContent(
      `At 30% commission and 10% ads and promotions, a marketplace app leaves you $24.00. Your ${SITE_NAME} site leaves you $38.54, which is $14.54 more.`,
    );
  });

  it("writes an announcement for every pair", () => {
    expect(new Set(COMBINATIONS.map(announcement)).size).toBe(9);
  });
});
