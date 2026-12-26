import { describe, expect, it } from "vitest";
import {
  ADS_PERCENTS,
  annualSavingCents,
  annualTotalCents,
  breakEvenOrders,
  COMMISSION_PERCENTS,
  count,
  DEFAULT_ADS_PERCENT,
  DEFAULT_COMMISSION_PERCENT,
  DEFAULT_ORDER_VOLUME,
  dishpatchAdvantageCents,
  dishpatchKeepsCents,
  lowestPlans,
  marketplaceKeepsCents,
  minus,
  ORDER_FEE_CENTS,
  ORDER_VOLUMES,
  PLAN_CENTS,
  PROCESSING_LABEL,
  planCosts,
  planVerdict,
  price,
  processingFeeCents,
  SAMPLE_ORDER_CENTS,
  SETUP_FEE_CENTS,
  usd,
} from "./pricing";

describe("the decided prices", () => {
  it("Pay per order is $1.00 per card order", () => {
    expect(usd(ORDER_FEE_CENTS)).toBe("$1.00");
  });

  it("Monthly is $149 and Annual is $139 a month", () => {
    expect(price(PLAN_CENTS.monthly)).toBe("$149");
    expect(price(PLAN_CENTS.annual)).toBe("$139");
  });

  it("Annual is $1,668 a year, $120 less than paying monthly", () => {
    expect(price(annualTotalCents())).toBe("$1,668");
    expect(price(annualSavingCents())).toBe("$120");
  });

  it("set-up is $99", () => {
    expect(price(SETUP_FEE_CENTS)).toBe("$99");
  });

  it("card processing is 2.9% + 30 cents", () => {
    expect(PROCESSING_LABEL).toBe("2.9% + 30¢");
  });

  it("the comparison offers 15, 25 and 30% commission and opens on 25%", () => {
    expect([...COMMISSION_PERCENTS]).toEqual([15, 25, 30]);
    expect(DEFAULT_COMMISSION_PERCENT).toBe(25);
    expect(COMMISSION_PERCENTS).toContain(DEFAULT_COMMISSION_PERCENT);
  });

  it("the defaults are among the choices", () => {
    expect(ADS_PERCENTS).toContain(DEFAULT_ADS_PERCENT);
    expect(ORDER_VOLUMES).toContain(DEFAULT_ORDER_VOLUME);
  });
});

describe("what a $40 order leaves", () => {
  it("card processing on $40.00 is $1.46", () => {
    expect(processingFeeCents(SAMPLE_ORDER_CENTS)).toBe(146);
  });

  it("leaves $38.54 on the owner's own site", () => {
    expect(usd(dishpatchKeepsCents(SAMPLE_ORDER_CENTS))).toBe("$38.54");
  });

  it("leaves $30.00 at 25% commission with no ads, $8.54 less", () => {
    expect(usd(marketplaceKeepsCents(SAMPLE_ORDER_CENTS, 25, 0))).toBe(
      "$30.00",
    );
    expect(usd(dishpatchAdvantageCents(SAMPLE_ORDER_CENTS, 25, 0))).toBe(
      "$8.54",
    );
  });

  // The nine combinations, as the board shows them: [commission, ads, marketplace keeps, more on Dishpatch]
  it.each([
    [15, 0, "$34.00", "$4.54"],
    [15, 5, "$32.00", "$6.54"],
    [15, 10, "$30.00", "$8.54"],
    [25, 0, "$30.00", "$8.54"],
    [25, 5, "$28.00", "$10.54"],
    [25, 10, "$26.00", "$12.54"],
    [30, 0, "$28.00", "$10.54"],
    [30, 5, "$26.00", "$12.54"],
    [30, 10, "$24.00", "$14.54"],
  ])(
    "%i%% commission and %i%% ads leaves %s, %s less",
    (commission, ads, keeps, more) => {
      expect(
        usd(marketplaceKeepsCents(SAMPLE_ORDER_CENTS, commission, ads)),
      ).toBe(keeps);
      expect(
        usd(dishpatchAdvantageCents(SAMPLE_ORDER_CENTS, commission, ads)),
      ).toBe(more);
    },
  );

  it("covers every combination the page offers", () => {
    expect(COMMISSION_PERCENTS.length * ADS_PERCENTS.length).toBe(9);
  });
});

describe("sums use whole cents", () => {
  it.each([1, 999, 1234, 3333, 4000, 123456])(
    "an order of %i cents",
    (order) => {
      for (const value of [
        processingFeeCents(order),
        dishpatchKeepsCents(order),
        marketplaceKeepsCents(order, 15, 5),
        dishpatchAdvantageCents(order, 30, 10),
      ])
        expect(Number.isInteger(value)).toBe(true);
    },
  );

  it("rounds card processing to the nearest cent", () => {
    // 2.9% of $12.34 is 35.786 cents
    expect(processingFeeCents(1234)).toBe(36 + 30);
    // 2.9% of $0.50 is 1.45 cents
    expect(processingFeeCents(50)).toBe(1 + 30);
  });

  it("what each side keeps and what is taken add back up to the order", () => {
    expect(dishpatchKeepsCents(4000) + processingFeeCents(4000)).toBe(4000);
  });
});

describe("which plan costs least", () => {
  it("a flat plan passes Pay per order at 149 card orders on Monthly and 139 on Annual", () => {
    expect(breakEvenOrders("monthly")).toBe(149);
    expect(breakEvenOrders("annual")).toBe(139);
  });

  it("at 60 orders Pay per order is lowest", () => {
    expect(lowestPlans(60)).toEqual(["payPerOrder"]);
  });

  it("at 150 and 400 orders Annual is lowest", () => {
    expect(lowestPlans(150)).toEqual(["annual"]);
    expect(lowestPlans(400)).toEqual(["annual"]);
  });

  it("the table for 150 orders matches the board", () => {
    expect(
      planCosts(150).map((row) => [
        row.plan,
        usd(row.ownerCents),
        usd(row.guestCents),
        usd(row.togetherCents),
        row.lowest,
      ]),
    ).toEqual([
      ["payPerOrder", "$0.00", "$150.00", "$150.00", false],
      ["monthly", "$149.00", "$0.00", "$149.00", false],
      ["annual", "$139.00", "$0.00", "$139.00", true],
    ]);
  });

  it("the tables for 60 and 400 orders match the board", () => {
    expect(planCosts(60).map((row) => usd(row.togetherCents))).toEqual([
      "$60.00",
      "$149.00",
      "$139.00",
    ]);
    expect(planCosts(400).map((row) => usd(row.togetherCents))).toEqual([
      "$400.00",
      "$149.00",
      "$139.00",
    ]);
  });

  it("just around 139 orders: Pay per order below, a tie at, Annual above", () => {
    expect(lowestPlans(138)).toEqual(["payPerOrder"]);
    expect(lowestPlans(139)).toEqual(["payPerOrder", "annual"]);
    expect(lowestPlans(140)).toEqual(["annual"]);
  });

  it("just around 149 orders: Monthly costs more than Pay per order below, the same at, less above", () => {
    const cost = (orders: number, plan: string) =>
      planCosts(orders).find((row) => row.plan === plan)?.togetherCents ??
      Number.NaN;
    expect(cost(148, "monthly")).toBeGreaterThan(cost(148, "payPerOrder"));
    expect(cost(149, "monthly")).toBe(cost(149, "payPerOrder"));
    expect(cost(150, "monthly")).toBeLessThan(cost(150, "payPerOrder"));
  });

  it("says which costs least in a sentence, worked out from the prices", () => {
    expect(planVerdict(60)).toBe(
      "At this volume Pay per order costs least, and none of it comes from you.",
    );
    expect(planVerdict(150)).toBe(
      "At this volume a flat plan costs less in all than Pay per order once the $150 your guests would pay in fees is counted, and their bill has no service fee on it.",
    );
    expect(planVerdict(400)).toContain("the $400 your guests would pay");
    expect(planVerdict(139)).toContain(
      "Pay per order and Annual cost the same",
    );
  });
});

describe("how amounts are written", () => {
  it("usd always shows cents", () => {
    expect(usd(0)).toBe("$0.00");
    expect(usd(3854)).toBe("$38.54");
    expect(usd(166800)).toBe("$1,668.00");
  });

  it("price shows cents only when there are some", () => {
    expect(price(0)).toBe("$0");
    expect(price(14900)).toBe("$149");
    expect(price(150)).toBe("$1.50");
  });

  it("minus uses a real minus sign and leaves zero unsigned", () => {
    expect(minus(146)).toBe("−$1.46");
    expect(minus(0)).toBe("$0.00");
  });

  it("count separates thousands", () => {
    expect(count(60)).toBe("60");
    expect(count(1200)).toBe("1,200");
  });
});
