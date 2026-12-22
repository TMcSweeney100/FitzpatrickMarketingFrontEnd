/** A list with a tick before each line. Mock-up: .ticks */
export function TickList({ items }: { items: string[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((item) => (
        <li
          key={item}
          className="relative border-b border-line py-3 pl-8 leading-[1.4] before:absolute before:top-[15px] before:left-1 before:h-[13px] before:w-[7px] before:rotate-[42deg] before:border-r-[2.5px] before:border-b-[2.5px] before:border-ink before:content-['']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
