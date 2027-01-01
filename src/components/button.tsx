import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowIcon } from "./icons";

type Variant = "primary" | "ink" | "outline" | "on-ink";
type Size = "md" | "lg";

const VARIANT: Record<Variant, string> = {
  primary: "btn-p",
  ink: "btn-k",
  outline: "btn-o",
  "on-ink": "btn-on-ink",
};

export function buttonClass(variant: Variant = "ink", size: Size = "md") {
  return ["btn", VARIANT[variant], size === "lg" ? "btn-lg" : ""]
    .filter(Boolean)
    .join(" ");
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
};

/** A link drawn as a button. Every call to action on the site is one of these. */
export function ButtonLink({
  variant,
  size,
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`${buttonClass(variant, size)} ${className}`.trim()}
    />
  );
}

/** A text link with an arrow, for "read more" links inside a section. */
export function MoreLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="more">
      {children}
      <ArrowIcon className="size-4" />
    </Link>
  );
}
