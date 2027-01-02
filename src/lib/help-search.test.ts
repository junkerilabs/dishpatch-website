import { describe, expect, it } from "vitest";
import { searchEntries } from "@/content/help";
import { nearly, prepare, search, wordsIn } from "./help-search";

const ready = prepare(searchEntries());
const first = (typed: string, most = 3) =>
  search(ready, typed)
    .slice(0, most)
    .map(({ slug }) => slug);

describe("what people type leads to the article", () => {
  it.each([
    ["how do i add staff", "add-team-member"],
    ["add employee", "add-team-member"],
    ["pin", "set-or-change-a-pin"],
    ["change pin", "set-or-change-a-pin"],
    ["refund", "refund-an-order"],
    ["refnd", "refund-an-order"],
    ["void order", "cancel-an-order"],
    ["cancle order", "cancel-an-order"],
    ["split the bill", "split-a-check"],
    ["86", "mark-item-sold-out"],
    ["out of stock", "mark-item-sold-out"],
    ["printer not working", "printer-does-not-print"],
    ["add printer", "add-a-kitchen-printer"],
    ["pair tablet", "pair-pos-or-kds"],
    ["clock in", "clock-in-and-out"],
    ["timesheet", "time-sheets"],
    ["hours", "change-business-hours"],
    ["closed for christmas", "special-hours-and-closures"],
    ["stop online orders", "pause-online-orders"],
    ["doordash", "email-orders-from-doordash-grubhub"],
    ["no internet", "internet-is-down"],
    ["tip", "add-a-tip"],
    ["change price", "change-a-price"],
    ["zoom", "zoom-and-dark-mode"],
    ["bigger text", "zoom-and-dark-mode"],
    ["end of day", "close-the-drawer"],
    ["forgot password", "forgot-password"],
    ["move table", "move-or-join-tables"],
    ["lock screen", "lock-time"],
  ])("%s", (typed, slug) => {
    expect(first(typed)).toContain(slug);
  });

  it("finds something while a word is still being typed", () => {
    expect(first("ref")).toContain("refund-an-order");
    expect(first("split ch")).toContain("split-a-check");
  });

  it("finds nothing for what is not there, and for nothing", () => {
    expect(first("xylophone")).toEqual([]);
    expect(first("  ")).toEqual([]);
  });
});

describe("the words of a question", () => {
  it("leaves out the small ones, unless there is nothing else", () => {
    expect(wordsIn("How do I add a PIN?")).toEqual(["add", "pin"]);
    expect(wordsIn("how do i")).toEqual(["how", "do", "i"]);
  });
});

describe("a typing mistake", () => {
  it("is one letter", () => {
    for (const typed of ["refnd", "refundd", "rafund", "refudn", "refund"])
      expect(nearly(typed, "refund"), typed).toBe(true);
    for (const typed of ["refu", "rafand", "fund"])
      expect(nearly(typed, "refund"), typed).toBe(false);
  });
});
