import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SITE_NAME } from "@/content/site";

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@/lib/pricing");
});

describe("Hero", () => {
  it("says what the platform is in one heading", async () => {
    const { Hero } = await import("./hero");
    render(<Hero demoHref={null} />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Online ordering on your own website. No commission.",
      }),
    ).toBeInTheDocument();
  });

  it("says nothing but the headline, one short text and the buttons", async () => {
    const { Hero } = await import("./hero");
    const { container } = render(<Hero demoHref="/demo" />);
    expect(
      [...container.querySelectorAll("h1, p")].map((part) => part.textContent),
    ).toEqual([
      "Online ordering on your own website. No commission.",
      "Book a demoSee pricing",
      `${SITE_NAME} builds your restaurant its own website with pickup and delivery ordering, a rewards program, and a live list of orders for the kitchen. Guests pay you directly.`,
    ]);
  });

  it("makes Book a demo the main button, with See pricing beside it", async () => {
    const { Hero } = await import("./hero");
    render(<Hero demoHref="/demo" />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual([
      "Book a demo",
      "See pricing",
    ]);
    expect(links[1]).toHaveAttribute("href", "/pricing");
    expect(links[0]).toHaveAccessibleName("Book a demo");
    expect(links[0]).toHaveAttribute("href", "/demo");
    expect(links[0]).toHaveClass("btn-p", "btn-lg");
  });

  it("links to a live sample only when there is one", async () => {
    const { Hero } = await import("./hero");
    const { unmount } = render(<Hero demoHref="/demo" />);
    expect(screen.queryByText(/live sample/i)).toBeNull();
    unmount();
    render(<Hero demoHref="/demo" sampleHref="https://sample.example.com" />);
    expect(
      screen.getByRole("link", { name: "See a live sample" }),
    ).toHaveAttribute("href", "https://sample.example.com");
  });

  it("shows a cook at work in a kitchen, with no caption, and loads that photo first", async () => {
    const { Hero } = await import("./hero");
    render(<Hero demoHref={null} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAccessibleName(/cook laughs .* restaurant kitchen/);
    expect(image).toHaveAttribute("loading", "eager");
    expect(image.getAttribute("src")).toContain("kitchen-flame");
    expect(image.closest("figure")).toBeNull();
  });
});

describe("CostStrip", () => {
  it("shows the three figures from the shared prices", async () => {
    const { CostStrip } = await import("./cost-strip");
    render(<CostStrip />);
    const strip = screen.getByRole("region", { name: "What it costs" });
    const figures = within(strip)
      .getAllByRole("definition")
      .map((node) => node.textContent);
    expect(figures).toEqual(["$0", "$0 a month", "2.9% + 30¢"]);
    expect(strip).toHaveTextContent("to start, with $1.00 per card order");
  });

  it("follows the shared prices when one changes", async () => {
    vi.doMock("@/lib/pricing", async (original) => ({
      ...(await original<typeof import("@/lib/pricing")>()),
      ORDER_FEE_CENTS: 125,
      PROCESSING_LABEL: "3.1% + 35¢",
    }));
    const { CostStrip } = await import("./cost-strip");
    render(<CostStrip />);
    const strip = screen.getByRole("region", { name: "What it costs" });
    expect(strip).toHaveTextContent("to start, with $1.25 per card order");
    expect(strip).toHaveTextContent("3.1% + 35¢");
    expect(strip).not.toHaveTextContent("$1.00");
  });
});

describe("Ordering", () => {
  it("has its heading, four points and two described phone pictures", async () => {
    const { Ordering } = await import("./ordering");
    render(<Ordering />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "A site your guests can order from",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(2);
    for (const image of images) {
      expect(image.getAttribute("alt")?.length).toBeGreaterThan(20);
      expect(image).toHaveAttribute("loading", "lazy");
    }
  });

  it("has no link to a checkout walk-through that does not exist", async () => {
    const { Ordering } = await import("./ordering");
    render(<Ordering />);
    expect(screen.queryByRole("link")).toBeNull();
  });
});
