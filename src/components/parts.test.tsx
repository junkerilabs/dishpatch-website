import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import shotLoader from "@/lib/image-loader";
import { ButtonLink, buttonClass, MoreLink } from "./button";
import { CaptionedShot } from "./shot";

describe("buttons and links", () => {
  it("draws a link as a button in the asked variant and size", () => {
    render(
      <ButtonLink href="/demo" variant="primary" size="lg">
        Book a demo
      </ButtonLink>,
    );
    const link = screen.getByRole("link", { name: "Book a demo" });
    expect(link).toHaveAttribute("href", "/demo");
    expect(link).toHaveClass("btn", "btn-p", "btn-lg");
  });

  it("uses the ink button at normal size by default", () => {
    expect(buttonClass()).toBe("btn btn-k");
  });

  it("draws a text link with an arrow that is hidden from screen readers", () => {
    render(<MoreLink href="/pricing">See pricing</MoreLink>);
    const link = screen.getByRole("link", { name: "See pricing" });
    expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("the screenshot frame", () => {
  it("shows the picture with its description and caption", () => {
    render(
      <CaptionedShot
        file="store-home.webp"
        alt="The home page of a restaurant site."
        width={1280}
        height={820}
        sizes="100vw"
        caption="Namche Kitchen, a sample restaurant"
      />,
    );
    const image = screen.getByRole("img", {
      name: "The home page of a restaurant site.",
    });
    expect(image).toHaveAttribute("width", "1280");
    expect(image).toHaveAttribute("height", "820");
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image.closest("figure")).toHaveTextContent(
      "Namche Kitchen, a sample restaurant",
    );
  });

  it("loads the first picture on a page straight away", () => {
    render(
      <CaptionedShot
        file="store-home.webp"
        alt="A restaurant site."
        width={1280}
        height={820}
        sizes="100vw"
        caption="A sample"
        first
      />,
    );
    expect(screen.getByRole("img")).toHaveAttribute("loading", "eager");
  });
});

describe("shotLoader", () => {
  it("points at the saved file that is just wide enough", () => {
    expect(shotLoader({ src: "/shots/a.webp", width: 360 })).toBe(
      "/shots/a-360.webp",
    );
    expect(shotLoader({ src: "/shots/a.webp", width: 400 })).toBe(
      "/shots/a-720.webp",
    );
    expect(shotLoader({ src: "/shots/a.webp", width: 1280 })).toBe(
      "/shots/a-1280.webp",
    );
  });

  it("never asks for a file wider than the widest one saved", () => {
    expect(shotLoader({ src: "/shots/a.webp", width: 3840 })).toBe(
      "/shots/a-1280.webp",
    );
  });
});
