import Link from "next/link";
import { work } from "@/content/work";
import { about } from "@/content/about";

/** Same arrow shape each time. Facing right is the same path flipped. */
function Arm({ href, ga, en, small, right, amber }: { href: string; ga: string; en: string; small: string; right: boolean; amber?: boolean }) {
  return (
    <Link
      href={href}
      className={`group relative block w-[min(100%,430px)] [filter:drop-shadow(0_12px_12px_#0b12262e)] transition-transform motion-reduce:transition-none max-sm:w-[calc(100%-22px)] ${
        right
          ? "ml-22 max-lg:ml-11 max-sm:ml-[22px] hover:translate-x-1.5 motion-reduce:hover:translate-x-0"
          : "mr-22 max-lg:mr-11 max-sm:mr-[22px] hover:-translate-x-1.5 motion-reduce:hover:translate-x-0"
      }`}
    >
      <svg viewBox="0 0 430 88" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
        <path
          d="M3 44 32 4Q34 2 37 2H420Q428 2 428 10V78Q428 86 420 86H37Q34 86 32 84Z"
          fill={amber ? "#ffb224" : "#fff"}
          stroke="#111317"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          transform={right ? "translate(430 0) scale(-1 1)" : undefined}
        />
      </svg>
      <span className={`relative flex h-22 items-center justify-between gap-4 max-sm:h-19 max-sm:gap-2.5 ${right ? "py-0 pr-[46px] pl-6 max-sm:pr-[34px] max-sm:pl-4" : "pr-6 pl-[46px] max-sm:pr-4 max-sm:pl-[34px]"}`}>
        <span>
          <i lang="ga" className="block text-base leading-[1.1] max-sm:text-sm">{ga}</i>
          <b className="block text-[29px] leading-[1.1] font-semibold tracking-[0.005em] uppercase max-sm:text-[21px]">{en}</b>
        </span>
        <small className="max-w-[9em] text-right text-sm leading-[1.25] text-balance max-sm:text-[13px]">{small}</small>
      </span>
    </Link>
  );
}

/** A post with a sign arm for each client's town, pointing right and left in turn, then "Your town". Mock-up: .sign */
export function RoadSign() {
  const { you } = about.local;
  return (
    <div className="relative grid justify-items-center gap-3.5 pt-[72px] pb-22 before:absolute before:top-9 before:bottom-0 before:left-1/2 before:-ml-[11px] before:w-[22px] before:rounded-t-[11px] before:bg-[linear-gradient(90deg,#6f7681,#c9ced6_32%,#8b929d_60%,#4c525c)] before:content-[''] max-sm:pt-12 max-sm:pb-16">
      {work.map((client, index) => (
        <Arm key={client.slug} href={`/work#${client.slug}`} ga={client.town.ga} en={client.town.en} small={client.client} right={index % 2 === 0} />
      ))}
      <Arm href="/contact#enquiry" ga={you.ga} en={you.en} small={you.text} right={work.length % 2 === 0} amber />
    </div>
  );
}
