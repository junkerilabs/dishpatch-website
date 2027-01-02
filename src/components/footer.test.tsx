import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CONTACT_EMAIL, SITE_NAME, TAGLINE } from "@/content/site";
import { Footer } from "./footer";

afterEach(() => {
  vi.useRealTimers();
});

describe("Footer", () => {
  it("shows the year of the visit on a page built the year before", () => {
    vi.useFakeTimers({ now: new Date("2026-12-31T12:00:00Z") });
    const page = document.createElement("div");
    page.innerHTML = renderToString(<Footer links={[]} />);
    document.body.append(page);
    expect(page).toHaveTextContent(`© 2026 ${SITE_NAME}`);

    vi.setSystemTime(new Date("2027-01-02T12:00:00Z"));
    render(<Footer links={[]} year={2026} />, {
      container: page,
      hydrate: true,
    });
    expect(page).toHaveTextContent(`© 2027 ${SITE_NAME}`);
  });

  it("says what the platform is and shows the year", () => {
    vi.useFakeTimers({ now: new Date("2026-06-01T12:00:00Z") });
    render(<Footer links={[]} />);
    expect(screen.getByText(TAGLINE)).toBeInTheDocument();
    expect(screen.getByText(`© 2026 ${SITE_NAME}`)).toBeInTheDocument();
  });

  it("lists the given links", () => {
    render(<Footer links={[{ label: "Pricing", href: "/pricing" }]} />);
    expect(screen.getByRole("link", { name: "Pricing" })).toHaveAttribute(
      "href",
      "/pricing",
    );
  });

  it("has no link column when no page exists to link to", () => {
    render(<Footer links={[]} />);
    expect(screen.queryByRole("navigation", { name: SITE_NAME })).toBeNull();
  });

  it("shows the address to write to", () => {
    render(<Footer links={[]} />);
    expect(screen.getByRole("link", { name: CONTACT_EMAIL })).toHaveAttribute(
      "href",
      `mailto:${CONTACT_EMAIL}`,
    );
  });

  it("links to the privacy page and both pages of terms, and not to a sign-in", () => {
    render(<Footer />);
    for (const [name, href] of [
      ["Privacy Policy", "/privacy"],
      ["Terms and Conditions", "/terms"],
      ["Partner Terms and Conditions", "/partner-terms"],
      ["Contact", "/contact"],
    ])
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    expect(screen.queryByText(/sign in/i)).toBeNull();
  });

  it("carries the notice about Facebook and Google, which says only what may happen", () => {
    render(<Footer />);
    expect(
      screen.getByText(/not part of the Facebook website/),
    ).toHaveTextContent("Facebook is a trademark of Meta Platforms, Inc.");
    const google = screen.getByText(/Google remarketing/);
    expect(google).toHaveTextContent(/^We may use Google remarketing pixels/);
    expect(google).toHaveTextContent("Google may place our ads");
  });
});
