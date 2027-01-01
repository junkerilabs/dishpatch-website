import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BookingSoon } from "./booking-soon";

describe("BookingSoon", () => {
  it("says that booking is not open, and names no address while there is none", () => {
    render(<BookingSoon email={null} />);
    expect(
      screen.getByRole("heading", { name: "Online booking opens soon." }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("leads to the address once there is one", () => {
    render(<BookingSoon email="demo@example.com" />);
    expect(
      screen.getByRole("link", { name: "demo@example.com" }),
    ).toHaveAttribute(
      "href",
      "mailto:demo@example.com?subject=Book%20a%20demo",
    );
  });
});
