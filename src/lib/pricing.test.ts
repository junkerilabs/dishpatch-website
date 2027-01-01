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
  DEFAULT_MONTH,
  DEFAULT_ORDER_VOLUME,
  dishpatchAdvantageCents,
  dishpatchKeepsCents,
  lowestPlans,
  marketplaceKeepsCents,
  minus,
  monthColumns,
  ORDER_FEE_CENTS,
  ORDER_VOLUMES,
  ordersToCoverMonthly,
  PLAN_CENTS,
  PROCESSING_LABEL,
  planCosts,
  planVerdict,
  price,
  processingFeeCents,
  SETUP_CENTS,
  setupFeeCents,
  setupLine,
  setupPlanNames,
  usd,
} from "./pricing";

describe("the decided prices", () => {
  it("Pay per order is $1.00 per card order", () => {
    expect(usd(ORDER_FEE_CENTS)).toBe("$1.00");
  });

  it("Monthly is $99 and Annual is $79 a month", () => {
    expect(price(PLAN_CENTS.monthly)).toBe("$99");
    expect(price(PLAN_CENTS.annual)).toBe("$79");
  });

  it("Annual is $948 a year, $240 less than paying monthly", () => {
    expect(price(annualTotalCents())).toBe("$948");
    expect(price(annualSavingCents())).toBe("$240");
  });

  it("set-up is $500 on Pay per order and nothing on the flat plans", () => {
    expect(SETUP_CENTS).toEqual({ payPerOrder: 50000, monthly: 0, annual: 0 });
    expect(price(setupFeeCents())).toBe("$500");
    expect(setupLine(SETUP_CENTS.payPerOrder)).toBe("$500 set-up, once");
    expect(setupLine(SETUP_CENTS.monthly)).toBe("No set-up fee");
    expect(setupPlanNames()).toEqual({
      withFee: "Pay per order",
      without: "Monthly and Annual",
    });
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
    expect(processingFeeCents(DEFAULT_MONTH.orderCents)).toBe(146);
  });

  it("leaves $38.54 on the owner's own site", () => {
    expect(usd(dishpatchKeepsCents(DEFAULT_MONTH.orderCents))).toBe("$38.54");
  });

  it("leaves $30.00 at 25% commission with no ads, $8.54 less", () => {
    expect(usd(marketplaceKeepsCents(DEFAULT_MONTH.orderCents, 25, 0))).toBe(
      "$30.00",
    );
    expect(usd(dishpatchAdvantageCents(DEFAULT_MONTH.orderCents, 25, 0))).toBe(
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
        usd(marketplaceKeepsCents(DEFAULT_MONTH.orderCents, commission, ads)),
      ).toBe(keeps);
      expect(
        usd(dishpatchAdvantageCents(DEFAULT_MONTH.orderCents, commission, ads)),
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
  it("a flat plan passes Pay per order at 99 card orders on Monthly and 79 on Annual", () => {
    expect(breakEvenOrders("monthly")).toBe(99);
    expect(breakEvenOrders("annual")).toBe(79);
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
      ["monthly", "$99.00", "$0.00", "$99.00", false],
      ["annual", "$79.00", "$0.00", "$79.00", true],
    ]);
  });

  it("the tables for 60 and 400 orders match the board", () => {
    expect(planCosts(60).map((row) => usd(row.togetherCents))).toEqual([
      "$60.00",
      "$99.00",
      "$79.00",
    ]);
    expect(planCosts(400).map((row) => usd(row.togetherCents))).toEqual([
      "$400.00",
      "$99.00",
      "$79.00",
    ]);
  });

  it("just around 79 orders: Pay per order below, a tie at, Annual above", () => {
    expect(lowestPlans(78)).toEqual(["payPerOrder"]);
    expect(lowestPlans(79)).toEqual(["payPerOrder", "annual"]);
    expect(lowestPlans(80)).toEqual(["annual"]);
  });

  it("just around 99 orders: Monthly costs more than Pay per order below, the same at, less above", () => {
    const cost = (orders: number, plan: string) =>
      planCosts(orders).find((row) => row.plan === plan)?.togetherCents ??
      Number.NaN;
    expect(cost(98, "monthly")).toBeGreaterThan(cost(98, "payPerOrder"));
    expect(cost(99, "monthly")).toBe(cost(99, "payPerOrder"));
    expect(cost(100, "monthly")).toBeLessThan(cost(100, "payPerOrder"));
  });

  it("says which costs least in a sentence, worked out from the prices", () => {
    expect(planVerdict(60)).toBe(
      "At this volume Pay per order costs least each month, and your guests pay all of it.",
    );
    expect(planVerdict(150)).toBe(
      "At this volume a flat plan costs less in all than Pay per order once the $150 your guests would pay in fees is counted, and their bill has no service fee on it.",
    );
    expect(planVerdict(400)).toContain("the $400 your guests would pay");
    expect(planVerdict(79)).toContain("Pay per order and Annual cost the same");
  });
});

describe("a month of orders, four ways", () => {
  const month = {
    ...DEFAULT_MONTH,
    commissionPercent: 25,
    adsPercent: 0,
  };
  const columns = (change: Partial<typeof month> = {}) =>
    Object.fromEntries(
      monthColumns({ ...month, ...change }).map((column) => [
        column.id,
        column,
      ]),
    );

  it("300 orders of $40 on Monthly cost the $99 plan and $438 card processing", () => {
    expect(columns().monthly).toMatchObject({
      planCents: 9900,
      fromSalesCents: 0,
      processingCents: 43800,
      ownerCents: 53700,
      guestCents: 0,
      setupCents: 0,
    });
  });

  it("on Pay per order guests pay $300, and the $500 set-up stays apart", () => {
    expect(columns().payPerOrder).toMatchObject({
      planCents: 0,
      ownerCents: 43800,
      guestCents: 30000,
      setupCents: 50000,
    });
  });

  it("the typical competitor takes $249 and $600 from the owner and $600 from guests", () => {
    const { competitor } = columns();
    expect(competitor.planCents + competitor.fromSalesCents).toBe(84900);
    expect(competitor.ownerCents).toBe(84900 + 43800);
    expect(competitor.guestCents).toBe(60000);
  });

  it("the marketplace takes its commission and ads, with card processing inside", () => {
    expect(columns().marketplace).toMatchObject({
      fromSalesCents: 300000,
      processingCents: null,
      ownerCents: 300000,
      guestCents: null,
      setupCents: null,
    });
    expect(columns({ adsPercent: 10 }).marketplace.ownerCents).toBe(420000);
  });

  it("no orders leaves only the plans", () => {
    expect(
      Object.values(columns({ orders: 0 })).map((c) => c.ownerCents),
    ).toEqual([9900, 0, 24900, 0]);
  });

  it("Monthly is covered by 12 orders of $40 at 25%, and by more at 15%", () => {
    expect(ordersToCoverMonthly(month)).toBe(12);
    expect(ordersToCoverMonthly({ ...month, commissionPercent: 15 })).toBe(22);
  });

  it("a very small order saves nothing, so no number of them covers the plan", () => {
    expect(
      ordersToCoverMonthly({
        orderCents: 200,
        commissionPercent: 15,
        adsPercent: 0,
      }),
    ).toBeNull();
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
