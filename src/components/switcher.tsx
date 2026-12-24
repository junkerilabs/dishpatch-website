import type { ReactNode } from "react";

export type SwitcherGroup = "a" | "b";

type PickProps = {
  /** The form name of the radio group. One per switcher on a page. */
  name: string;
  /** What is being chosen, read out before the choices. */
  legend: string;
  options: ReactNode[];
  /** The index of the choice that is on when the page loads. */
  defaultIndex?: number;
  /** Which panels the group decides: those with data-a or those with data-b. */
  group?: SwitcherGroup;
};

/**
 * The choices of a switcher: radio buttons drawn as buttons. Radio buttons give
 * arrow-key use and "2 of 3" announcements for free, and the choice works
 * before any script loads because the CSS reads `:checked`.
 */
export function Pick({
  name,
  legend,
  options,
  defaultIndex = 0,
  group = "a",
}: PickProps) {
  return (
    <fieldset className="pick">
      <legend>{legend}</legend>
      {options.map((option, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the choices are fixed and the index is the value
        <label key={index}>
          <input
            type="radio"
            name={name}
            value={index}
            data-group={group}
            defaultChecked={index === defaultIndex}
          />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** Wraps the choices and their panels. A panel is any element with data-a (and data-b). */
export function Switcher({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`opt ${className}`.trim()}>{children}</div>;
}

/** One panel of a switcher: shown while its choice (or pair of choices) is on. */
export function Panel({
  a,
  b,
  children,
  className,
}: {
  a: number;
  b?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-a={a} data-b={b} className={className}>
      {children}
    </div>
  );
}
