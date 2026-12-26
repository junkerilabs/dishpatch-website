import { SITE_NAME } from "@/content/site";

/** The mark: an order ticket with its two notches. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 28 28"
      width={size}
      height={size}
      aria-hidden="true"
      className="block flex-none"
    >
      <path
        d="M4 3h20v8a3 3 0 0 0 0 6v8H4v-8a3 3 0 0 0 0-6V3Z"
        className="fill-acc"
      />
      <path
        d="M10 10h8M10 14h8M10 18h5"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        className="stroke-ink"
      />
    </svg>
  );
}

export function Logo({
  size = 22,
  mark = 26,
}: {
  size?: number;
  mark?: number;
}) {
  return (
    <span
      className="d inline-flex items-center gap-2 tracking-[-0.03em]"
      style={{ fontSize: size }}
    >
      <Mark size={mark} />
      {SITE_NAME.toLowerCase()}
    </span>
  );
}
