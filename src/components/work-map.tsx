import Link from "next/link";
import { work } from "@/content/work";
import { MAP_HEIGHT, MAP_WIDTH, project, toPath } from "@/lib/map";
import { LandAndWater } from "./drawings/land-water";

/* Where each label sits against its pin. The phone sizes are smaller, because the map is. */
const sides = {
  right: "[transform:translate(18px,-50%)] max-sm:[transform:translate(13px,-50%)]",
  left: "[transform:translate(calc(-100%-18px),-50%)] max-sm:[transform:translate(calc(-100%-13px),-50%)]",
  below: "[transform:translate(-50%,18px)] max-sm:[transform:translate(-50%,13px)]",
};

/** Our Work's map of the clients. A new client in work.ts gets its own pin and label. Mock-up: .map */
export function WorkMap() {
  const west2east = [...work].sort((a, b) => a.place.lng - b.place.lng);
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white shadow-lift">
      <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} aria-hidden="true" className="block h-auto w-full">
        <LandAndWater />
        <path d={toPath(west2east.map((client) => client.place))} fill="none" stroke="#111317" strokeWidth="2" opacity=".28" />
        {work.map((client) => {
          const { x, y } = project(client.place);
          return (
            <g key={client.slug} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <circle r="13" fill="#fff" />
              <circle r="8.5" fill="#ffb224" stroke="#111317" strokeWidth="2.5" />
            </g>
          );
        })}
      </svg>
      {work.map((client) => {
        const { x, y } = project(client.place);
        return (
          <Link
            key={client.slug}
            href={`/work#${client.slug}`}
            style={{ left: `${((x / MAP_WIDTH) * 100).toFixed(1)}%`, top: `${((y / MAP_HEIGHT) * 100).toFixed(1)}%` }}
            className={`group absolute grid gap-px rounded-[10px] bg-white px-[11px] py-[7px] text-sm leading-[1.25] whitespace-nowrap shadow-[0_0_0_1px_#e3e5ea,0_10px_20px_-12px_#0b122655] max-sm:px-[9px] max-sm:py-[5px] max-sm:text-[13px] ${sides[client.tag.side]}`}
          >
            <b className="font-semibold group-hover:underline group-hover:decoration-amber group-hover:decoration-2 group-hover:underline-offset-[3px]">{client.tag.label}</b>
            <span className="text-mute max-sm:hidden">{client.tag.text}</span>
          </Link>
        );
      })}
    </div>
  );
}
