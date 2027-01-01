import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, SITE_NAME, TAGLINE } from "@/content/site";
import { Footer } from "./footer";

describe("Footer", () => {
  it("says what the platform is and shows the year", () => {
    render(<Footer links={[]} year={2026} />);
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
    expect(screen.queryByRole("navigation")).toBeNull();
    // Only the address to write to.
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("shows the address to write to", () => {
    render(<Footer links={[]} />);
    expect(screen.getByRole("link", { name: CONTACT_EMAIL })).toHaveAttribute(
      "href",
      `mailto:${CONTACT_EMAIL}`,
    );
  });

  it("does not link to sign-in, privacy or terms pages", () => {
    render(<Footer links={[{ label: "Pricing", href: "/pricing" }]} />);
    expect(screen.queryByText(/sign in|privacy|terms/i)).toBeNull();
  });
});
