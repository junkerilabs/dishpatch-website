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
    render(<Header links={[]} demoHref={null} loginHref={null} />);
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryByText("Menu")).toBeNull();
  });

  it("offers Log in beside Book a demo and last in the phone menu", () => {
    render(
      <Header links={links} demoHref="/demo" loginHref="https://app.test" />,
    );
    const logins = screen.getAllByRole("link", {
      name: "Log in",
      hidden: true,
    });
    expect(logins.map((link) => link.getAttribute("href"))).toEqual([
      "https://app.test",
      "https://app.test",
    ]);
    const phone = screen.getByRole("navigation", {
      name: "Main, phone",
      hidden: true,
    });
    expect(
      within(phone).getAllByRole("link", { hidden: true }).at(-1),
    ).toHaveTextContent("Log in");
  });

  it("has no Log in when there is nowhere to log in", () => {
    render(<Header links={links} demoHref="/demo" loginHref={null} />);
    expect(screen.queryByText("Log in")).toBeNull();
  });
});
