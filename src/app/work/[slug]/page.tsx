import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ContactButtons } from "@/components/contact-buttons";
import { ContactPanel } from "@/components/contact-panel";
import { WestLakeTall, WestLakeWide } from "@/components/drawings/west-lake-case";
import { JoinedDots } from "@/components/joined-dots";
import { PhotoSlot } from "@/components/photo-slot";
import { WaitingOnFinn } from "@/components/waiting-on-finn";
import { caseStudy as words } from "@/content/case-study";
import { work } from "@/content/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((client) => ({ slug: client.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const client = work.find((item) => item.slug === slug);
  return client ? { title: client.client, description: client.summary } : {};
}

/** Drawings that hold the place of a client's photos until Finn's arrive. Only West Lake has them so far. */
const drawings: Record<string, { wide: ReactNode; tall: ReactNode }> = {
  "west-lake": { wide: <WestLakeWide />, tall: <WestLakeTall /> },
};

const soon = (text: string) => (
  <span className="absolute top-3.5 right-3.5 rounded-lg bg-white/95 px-2.5 py-[5px] text-[13px] font-medium max-sm:top-2.5 max-sm:right-2.5 max-sm:text-xs">{text}</span>
);

/** Mock-up: docs/mockups/case-study.html. One page per client, built from work.ts. */
export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const client = work.find((item) => item.slug === slug);
  if (!client) notFound();

  const drawing = drawings[client.slug];
  const figures = Array.isArray(client.figures) ? client.figures : null;
  const result = figures?.[0];
  const jobs = client.jobs ?? client.work.map((title) => ({ title }));
  const more = client.results.slice(1);
  const others = work.filter((item) => item.slug !== client.slug);
  // West Lake's headline already names it, so its name isn't repeated beside the logo.
  const nameBesideLogo = !client.headline.replaceAll("\u00a0", " ").includes(client.client);

  return (
    <>
      <section className="bg-soft pt-header">
        <div className="shell">
          <Link href="/work" className="mt-5 inline-block text-base text-mute underline decoration-[#b9bec8] underline-offset-[5px] hover:text-ink hover:decoration-amber">{words.back}</Link>
          <div className="grid grid-cols-[7fr_5fr] items-end gap-x-[72px] gap-y-9 pt-[26px] pb-12 max-md:grid-cols-1 max-md:pt-[22px] max-md:pb-9">
            <h1>{client.headline}</h1>
            <div>
              {!figures && <div className="mb-6"><WaitingOnFinn item={client.figures as { ask: string }} /></div>}
              <div className="mb-7 flex items-center gap-[18px]">
                <Image src={client.logo} alt="" width={64} height={64} className="size-16 flex-none object-cover [clip-path:inset(2px_round_14px)]" />
                <p className="max-w-[34ch] leading-[1.4] text-mute">
                  {nameBesideLogo && <b className="block font-semibold text-ink">{client.client}</b>}
                  {client.about}
                </p>
              </div>
              <ContactButtons />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[linear-gradient(#f3f4f6_62%,#fff_0)]">
        <div className="shell">
          <PhotoSlot photo={client.gallery[0]} sizes="(min-width: 1280px) 1184px, 100vw" className="aspect-[1184/470] rounded-3xl max-sm:aspect-[4/3]">
            {drawing && <>{drawing.wide}{soon(words.soon)}</>}
          </PhotoSlot>
        </div>
      </div>

      <section className="shell grid grid-cols-[7fr_4fr] items-center gap-x-24 gap-y-12 py-section max-md:grid-cols-1">
        <div>
          <h2>{client.beforeHeading ?? words.before}</h2>
          {[...client.background, client.before].map((paragraph) => (
            <p key={paragraph} className="mt-[22px] max-w-[54ch] text-[19px] text-mute">{paragraph}</p>
          ))}
        </div>
        <PhotoSlot photo={client.gallery[1]} sizes="(min-width: 900px) 33vw, 100vw" className="aspect-[4/5] rounded-[22px] max-md:aspect-square">
          {drawing && <>{drawing.tall}{soon(words.soonShort)}</>}
        </PhotoSlot>
      </section>

      <section className="on-dark bg-ink py-[clamp(72px,8vw,112px)] text-white">
        <div className="shell">
          <h2 className="max-w-[20ch]">{client.didHeading ?? words.did}</h2>
          <JoinedDots jobs={jobs} result={result} />
          {(more.length > 0 || client.note) && (
            <div className="mt-16 grid grid-cols-[1fr_1fr_1.3fr] gap-x-12 gap-y-5 border-t border-[#343840] pt-7 max-md:mt-11 max-md:grid-cols-1">
              {more.map((line) => <p key={line} className="text-lg leading-[1.4]">{line}</p>)}
              {client.note && <p className="text-base leading-[1.4] text-dim">{client.note}</p>}
            </div>
          )}
        </div>
      </section>

      {client.quote && (
        <section className="shell py-section">
          <figure className="rounded-3xl bg-amber p-[clamp(32px,5.4vw,72px)]">
            <blockquote className="max-w-[26ch] text-[length:clamp(27px,3.3vw,46px)] leading-[1.16] font-medium tracking-[-0.03em] text-balance">“{client.quote.text}”</blockquote>
            {client.quoteMore && <p className="mt-[26px] max-w-[56ch] text-[19px]">“{client.quoteMore}”</p>}
            <figcaption className="mt-8"><strong className="font-semibold">{client.quote.person}</strong>, {client.quote.role}</figcaption>
          </figure>
        </section>
      )}

      <section className="shell pb-[clamp(72px,9vw,120px)]">
        <h2>{words.more}</h2>
        <ul className="mt-8 border-b border-line">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/work/${item.slug}`} className="group grid grid-cols-[64px_1fr_auto] items-center gap-[22px] border-t border-line py-5 max-sm:grid-cols-[52px_1fr] max-sm:gap-x-4 max-sm:gap-y-1">
                <Image src={item.logo} alt="" width={64} height={64} className="size-16 object-cover [clip-path:inset(2px_round_14px)] max-sm:row-span-2 max-sm:size-[52px]" />
                <h3 className="group-hover:underline group-hover:decoration-amber group-hover:decoration-[3px] group-hover:underline-offset-[5px] max-sm:self-end">{item.client}</h3>
                <span className="text-right text-mute max-sm:self-start max-sm:text-left">
                  {Array.isArray(item.figures) ? `${item.figures[0].figure} ${item.figures[0].label}` : item.tag.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactPanel title={words.end} />
    </>
  );
}
