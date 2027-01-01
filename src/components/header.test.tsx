import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SITE_NAME } from "@/content/site";
import { Header } from "./header";

const links = [
  { label: "Product", href: "/#product" },
  { label: "Pricing", href: "/pricing" },
];

describe("Header", () => {
  it("links the logo to the home page", () => {
    render(<Header links={[]} demoHref={null} />);
    expect(
      screen.getByRole("link", { name: `${SITE_NAME} home` }),
    ).toHaveAttribute("href", "/");
  });

  it("shows the given links and marks the current page", () => {
    render(<Header links={links} demoHref="/demo" current="Pricing" />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Product" })).toHaveAttribute(
      "href",
      "/#product",
    );
    expect(within(nav).getByRole("link", { name: "Pricing" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      within(nav).getByRole("link", { name: "Product" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("shows Book a demo only when that page exists", () => {
    const { unmount } = render(<Header links={links} demoHref="/demo" />);
    expect(screen.getByRole("link", { name: "Book a demo" })).toHaveAttribute(
      "href",
      "/demo",
    );
    unmount();
    render(<Header links={links} demoHref={null} />);
    expect(screen.queryByRole("link", { name: "Book a demo" })).toBeNull();
  });

  it("has no menu and no empty navigation when there are no links", () => {
    render(<Header links={[]} demoHref={null} />);
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryByText("Menu")).toBeNull();
  });

  it("never offers a sign-in link", () => {
    render(<Header links={links} demoHref="/demo" />);
    expect(screen.queryByText(/sign in/i)).toBeNull();
  });
});
