import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PhoneBarArea } from "./phone-bar";

describe("PhoneBarArea", () => {
  it("has See pricing and Book a demo, for phones only", () => {
    render(<PhoneBarArea pricingHref="/pricing">Text</PhoneBarArea>);
    const bar = screen.getByRole("navigation", { name: "Pricing and demo" });
    expect(bar).toHaveClass("md:hidden");
    expect(
      within(bar)
        .getAllByRole("link")
        .map((link) => [link.textContent, link.getAttribute("href")]),
    ).toEqual([
      ["See pricing", "/pricing"],
      ["Book a demo", "/demo"],
    ]);
  });

  it("has no bar when there is nowhere to go", () => {
    render(<PhoneBarArea demoHref={null}>Text</PhoneBarArea>);
    expect(screen.queryByRole("navigation")).toBeNull();
  });
});
