import { ButtonLink } from "./button";

type ClosingCallProps = {
  title: string;
  text: string;
  /** Where "Book a demo" leads. The button shows only when the page exists. */
  demoHref: string | null;
  /** A second, quieter button. */
  secondary?: { label: string; href: string } | null;
};

/** The dark band at the foot of a page: one last call to book a demo. */
export function ClosingCall({
  title,
  text,
  demoHref,
  secondary,
}: ClosingCallProps) {
  return (
    <section className="on-ink bg-ink text-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-[clamp(40px,5.6vw,72px)]">
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 className="d h2">{title}</h2>
          <p className="mt-[10px] max-w-[34em] text-on-ink">{text}</p>
        </div>
        {(demoHref || secondary) && (
          <div className="flex flex-wrap gap-2">
            {demoHref && (
              <ButtonLink href={demoHref} variant="primary" size="lg">
                Book a demo
              </ButtonLink>
            )}
            {secondary && (
              <ButtonLink href={secondary.href} variant="on-ink" size="lg">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
