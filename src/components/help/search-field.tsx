import { SearchIcon } from "@/components/icons";

/**
 * The search box. Without `onChange` it is a plain form that opens the help
 * center with what was typed, which works on every page.
 */
export function SearchField({
  value,
  onChange,
  onSubmit,
}: {
  value?: string;
  onChange?: (typed: string) => void;
  onSubmit?: () => void;
}) {
  return (
    <search>
      <form
        action="/help"
        onSubmit={
          onSubmit &&
          ((event) => {
            event.preventDefault();
            onSubmit();
          })
        }
        className="relative max-w-[44rem]"
      >
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-mut" />
        <input
          type="search"
          name="q"
          aria-label="Search help"
          placeholder="Search help"
          autoComplete="off"
          value={value}
          onChange={onChange && ((event) => onChange(event.target.value))}
          className="in min-h-[3.5rem] pr-4 pl-12 text-[1.125rem]"
        />
      </form>
    </search>
  );
}
