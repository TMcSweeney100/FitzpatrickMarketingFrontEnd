import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { ContactPanel } from "@/components/contact-panel";
import { FinnTable } from "@/components/drawings/finn-table";
import { PhotoSlot } from "@/components/photo-slot";
import { RoadSign } from "@/components/road-sign";
import { WaitingOnFinn } from "@/components/waiting-on-finn";
import { about as words } from "@/content/about";
import { finn } from "@/content/finn";
import { work } from "@/content/work";
import styles from "@/components/about-hero.module.css";

export const metadata: Metadata = { title: words.title, description: words.description };

/** Mock-up: docs/mockups/about.html. The page is about Finn only. Never name or show Tim. */
export default function AboutPage() {
  return (
    <>
      <section className="bg-soft pt-header">
        <div className={`shell ${styles.meet}`}>
          <h1><span>{words.hero.first}</span> <span>{words.hero.second}</span></h1>
          <div className={styles.me}>
            <PhotoSlot photo={words.photo} sizes="(min-width: 1180px) 392px, 100vw" className="size-full" priority>
              <FinnTable />
              <span className="absolute top-3.5 left-3.5 rounded-lg bg-white/95 px-2.5 py-[5px] text-[13px] font-medium max-sm:text-xs">{words.hero.soon}</span>
            </PhotoSlot>
          </div>
          <p className={styles.lead}>{words.hero.lead}</p>
          <div className={styles.reach}>
            <p className={styles.reachLine}>{words.hero.reach}</p>
            <ContactButtons />
          </div>
        </div>
      </section>

      <section className="shell grid grid-cols-[4fr_8fr] gap-x-[72px] gap-y-8 py-section max-md:grid-cols-1">
        <h2>{words.why.heading}</h2>
        <div>
          <p className="text-[length:clamp(25px,2.7vw,38px)] leading-[1.24] font-medium tracking-[-0.025em] text-pretty">{words.why.big}</p>
          <p className="mt-[26px] mb-9 max-w-[54ch] text-[19px] text-mute">{words.why.text}</p>
          <WaitingOnFinn item={finn.background} />
        </div>
      </section>

      <section className="overflow-hidden bg-soft">
        <div className="shell grid grid-cols-[6fr_5fr] gap-x-[72px] gap-y-12 max-md:grid-cols-1 max-md:gap-y-0">
          <RoadSign />
          <div className="self-center py-[72px] max-md:order-first max-md:pt-[72px] max-md:pb-0">
            <h2>{words.local.heading}</h2>
            {words.local.text.map((line) => <p key={line} className="mt-[18px] max-w-[42ch] text-[19px] text-mute">{line}</p>)}
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="shell py-section">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2>{words.plain.heading[0]}<br />{words.plain.heading[1]}</h2>
            <p className="max-w-[34ch] text-lg text-dim">{words.plain.text}</p>
          </div>
          <dl className="mt-12">
            {words.plain.words.map((item) => (
              <div key={item.word} className="grid grid-cols-[5fr_7fr] items-baseline gap-x-10 gap-y-1.5 border-t border-[#2c3038] py-5 max-sm:grid-cols-1">
                <dt className="text-[length:clamp(26px,2.9vw,40px)] leading-[1.1] font-medium tracking-[-0.03em] text-[#a2a9b5]">
                  <del className="decoration-amber decoration-[3px]">{item.word}</del>
                </dt>
                <dd className="text-[length:clamp(19px,1.7vw,23px)] leading-[1.35] tracking-[-0.01em]">{item.means}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell py-section">
        <div className="mb-11 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2>{words.said.heading}</h2>
          <Link href="/work" className="link-more">{words.said.link}</Link>
        </div>
        <div className="grid grid-cols-3 max-md:grid-cols-1 max-md:gap-9">
          {words.said.quotes.map((quote) => {
            const client = work.find((item) => item.slug === quote.slug);
            if (!client?.quote) return null;
            return (
              <figure key={quote.slug} className="flex flex-col justify-between gap-9 border-l border-line px-9 py-1 first:border-0 first:pl-0 last:pr-0 max-md:gap-[22px] max-md:border-0 max-md:border-t max-md:px-0 max-md:pt-9 max-md:first:pt-0 max-md:first:border-0">
                <blockquote className="text-[length:clamp(21px,1.9vw,26px)] leading-[1.3] font-medium tracking-[-0.02em] text-pretty">“{quote.text}”</blockquote>
                <figcaption className="flex min-h-[61px] items-start gap-3.5 text-[15px] leading-[1.35] text-mute">
                  <Image src={client.logo} alt="" width={52} height={52} className="size-[52px] flex-none object-cover [clip-path:inset(2px_round_12px)]" />
                  <span><strong className="block font-semibold text-ink">{client.quote.person}</strong>{client.quote.role}, {client.client}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <ContactPanel title={words.end.title} text={words.end.text} />
    </>
  );
}
