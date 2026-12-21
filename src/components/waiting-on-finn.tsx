import type { Pending } from "@/content/types";

/**
 * Finn's answer as normal text, once it's filled in (in src/content/finn.ts).
 * Until then, a dashed amber box says what we're waiting for. Mock-up: .tbc
 */
export function WaitingOnFinn({ item, className = "" }: { item: Pending; className?: string }) {
  if (item.answer) return <p className={className}>{item.answer}</p>;
  return (
    <p data-waiting-on-finn={item.ask} className="max-w-[60ch] rounded-xl border-2 border-dashed border-wait-line bg-wait px-[18px] py-3.5 text-base leading-[1.45] text-ink">
      <b className="block font-semibold">Waiting on Finn</b>
      {item.ask}
    </p>
  );
}
