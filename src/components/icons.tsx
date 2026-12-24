import type { ReactNode } from "react";

/** Line icons from the design source. Decorative: the text beside them says what they mean. */
function Icon({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block flex-none"
    >
      {children}
    </svg>
  );
}

export const ArrowIcon = ({ size }: { size?: number }) => (
  <Icon size={size}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </Icon>
);

export const MenuIcon = ({ size }: { size?: number }) => (
  <Icon size={size}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);

export const CheckIcon = ({ size }: { size?: number }) => (
  <Icon size={size}>
    <path d="m5 12 5 5 9-10" />
  </Icon>
);
