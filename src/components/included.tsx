import { INCLUDED, type IncludedGroup } from "@/content/included";

function Items({ items }: { items: IncludedGroup["items"] }) {
  return items.map(({ name, text }) => (
    <li key={name} className="border-t border-line py-3">
      <b className="block">{name}</b>
      <span className="text-[1rem] text-ink2">{text}</span>
    </li>
  ));
}

/**
 * What every plan includes, in three groups. Three columns on a desktop. On a
 * phone each group opens and closes; that is a <details>, so it needs no script
 * and works with a keyboard.
 */
export function Included({ groups = INCLUDED }: { groups?: IncludedGroup[] }) {
  return (
    <>
      <div className="hidden grid-cols-3 gap-[clamp(1.25rem,3.2vw,2.5rem)] md:grid">
        {groups.map(({ group, items }) => (
          <div key={group}>
            <h3 className="border-b border-ink pb-3 text-[1.0625rem] font-bold">
              {group}
            </h3>
            <ul className="-mt-px list-none p-0">
              <Items items={items} />
            </ul>
          </div>
        ))}
      </div>
      <div className="faq md:hidden">
        {groups.map(({ group, items }) => (
          <details key={group}>
            <summary>
              <h3 className="text-[1.125rem] font-bold">{group}</h3>
            </summary>
            <ul className="list-none p-0 pb-2">
              <Items items={items} />
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}
