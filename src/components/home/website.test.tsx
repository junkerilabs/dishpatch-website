import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Included } from "@/components/included";
import { INCLUDED } from "@/content/included";
import { SAMPLE_SITES, Website } from "./website";
import { WhatIsIncluded } from "./what-is-included";

describe("Website", () => {
  it("says the platform builds the site, in three steps", () => {
    render(<Website />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "We build the website. You run it.",
      }),
    ).toBeInTheDocument();
    const steps = screen.getAllByRole("list")[0];
    expect(within(steps).getAllByRole("listitem")).toHaveLength(3);
    expect(steps).toHaveTextContent("We design and build it");
  });

  it("shows three sample sites and says they are samples", () => {
    render(<Website />);
    const pictures = screen.getAllByRole("img");
    expect(pictures).toHaveLength(3);
    for (const picture of pictures)
      expect(picture).toHaveAccessibleName(/a sample restaurant site/);
    expect(screen.getByText(/^Three sample restaurants\./)).toBeInTheDocument();
    expect(SAMPLE_SITES.map((site) => site.kind)).toEqual([
      "Pizza, burgers and cheesesteaks",
      "Barbecue",
      "Noodle bar",
    ]);
  });

  it("has no “Open the site” link, because no live sample site exists", () => {
    render(<Website />);
    expect(screen.queryByText(/open the site/i)).toBeNull();
    for (const link of screen.getAllByRole("link"))
      expect(link.getAttribute("href")).toMatch(
        /^\/shots\/sample-\w+-1280\.webp$/,
      );
  });
});

describe("Included", () => {
  it("lists every group and item once for a desktop and once for a phone", () => {
    render(<Included />);
    for (const { group, items } of INCLUDED) {
      expect(
        screen.getAllByRole("heading", { level: 3, name: group }),
      ).toHaveLength(2);
      for (const { name, text } of items) {
        expect(screen.getAllByText(name, { selector: "b" })).toHaveLength(2);
        expect(screen.getAllByText(text)).toHaveLength(2);
      }
    }
  });

  it("on a phone each group is a closed <details> with its name as the button", () => {
    // Opening and closing is the browser's own <details> behaviour, which jsdom
    // does not run. The browser test opens and closes a group with the keyboard.
    const { container } = render(<Included />);
    const groups = [...container.querySelectorAll("details")];
    expect(groups).toHaveLength(3);
    expect(groups.every((group) => !group.open)).toBe(true);
    expect(
      groups.map((group) => group.querySelector("summary")?.textContent),
    ).toEqual(INCLUDED.map(({ group }) => group));
    for (const group of groups)
      expect(group.firstElementChild?.tagName).toBe("SUMMARY");
  });

  it("keeps a closed group's text in the page, so it reads without script", () => {
    const { container } = render(<Included />);
    const closed = container.querySelector("details") as HTMLDetailsElement;
    expect(closed.open).toBe(false);
    expect(closed).toHaveTextContent(INCLUDED[0].items[0].text);
  });

  it("is written once: the list comes from the shared content", () => {
    render(
      <Included
        groups={[
          {
            group: "For testing",
            items: [{ name: "One", text: "Only item." }],
          },
        ]}
      />,
    );
    expect(screen.getAllByText("Only item.")).toHaveLength(2);
    expect(screen.queryByText("Ordering")).toBeNull();
  });
});

describe("WhatIsIncluded", () => {
  it("links to pricing only when that page exists", () => {
    const { unmount } = render(<WhatIsIncluded pricingHref={null} />);
    expect(screen.queryByRole("link", { name: "See pricing" })).toBeNull();
    unmount();
    render(<WhatIsIncluded pricingHref="/pricing" />);
    expect(screen.getByRole("link", { name: "See pricing" })).toHaveAttribute(
      "href",
      "/pricing",
    );
  });
});
