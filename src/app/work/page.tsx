import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { ContactPanel } from "@/components/contact-panel";
import { clientDrawings } from "@/components/drawings/clients";
import { PhotoSlot } from "@/components/photo-slot";
import { TickList } from "@/components/tick-list";
import { WaitingOnFinn } from "@/components/waiting-on-finn";
import { WorkMap } from "@/components/work-map";
import { ourWork as words } from "@/content/our-work";
import { work } from "@/content/work";

export const metadata: Metadata = { title: words.title, description: words.description };

const boxOnPicture = "absolute bottom-5 left-5 shadow-lift max-sm:relative max-sm:bottom-auto max-sm:left-auto max-sm:mx-3.5 max-sm:-mt-10";

/** Mock-up: docs/mockups/our-work.html. Everything comes from work.ts, so a new client adds its own pin, story and page. */
export default function OurWorkPage() {
  const { cases } = words;
  return (
    <>
      <section className="bg-soft pt-header">
        <div className="shell grid grid-cols-[5fr_7fr] items-center gap-14 pt-8 pb-24 max-md:grid-cols-1 max-md:gap-10 max-md:pt-6 max-md:pb-16">
          <div>
            <h1>{words.hero.heading}</h1>
            <p className="mt-[22px] max-w-[40ch] text-[19px] text-mute">{words.hero.lead}</p>
            <div className="mt-8"><ContactButtons /></div>
            <p className="mt-[26px] text-[15px] text-mute">{words.hero.hint}</p>
          </div>
          <WorkMap />
        </div>
      </section>

      <section aria-label={cases.label} className="shell pt-[clamp(72px,9vw,120px)]">
        {work.map((client) => {
          const Drawing = clientDrawings[client.slug];
          const figures = Array.isArray(client.figures) ? client.figures : null;
          return (
            <article key={client.slug} id={client.slug} className="grid grid-cols-[6fr_5fr] items-start gap-x-[72px] gap-y-10 border-t border-line py-16 first:border-0 first:pt-0 max-md:grid-cols-1 max-md:gap-9 max-md:py-12">
              <div className="relative">
                <PhotoSlot photo={client.cover} sizes="(min-width: 900px) 50vw, 100vw" className="aspect-[4/3] rounded-[22px]">
                  {Drawing && (
                    <>
                      <Drawing />
                      <span className="absolute top-3.5 right-3.5 rounded-lg bg-white/95 px-2.5 py-[5px] text-[13px] font-medium max-sm:top-2.5 max-sm:right-2.5 max-sm:text-xs">{cases.soon}</span>
                    </>
                  )}
                </PhotoSlot>
                {figures ? (
                  <div className={`flex gap-[22px] rounded-[18px] bg-white px-[22px] pt-[18px] pb-5 max-w-[calc(100%-40px)] max-sm:max-w-none ${boxOnPicture}`}>
                    {figures.map((item) => (
                      <div key={item.figure} className="max-w-[170px] not-first:border-l not-first:border-line not-first:pl-[22px] max-sm:max-w-none max-sm:flex-1">
                        <b className="block text-[length:clamp(42px,4.4vw,60px)] leading-[0.95] font-medium tracking-[-0.05em]">{item.figure}</b>
                        <span className="mt-2 block text-[15px] leading-[1.35]">{item.label}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={`max-w-[340px] rounded-xl max-sm:max-w-none ${boxOnPicture}`}>
                    <WaitingOnFinn item={client.figures as { ask: string }} />
                  </div>
                )}
              </div>

              <div>
                <div className="mb-7 flex items-center gap-[18px]">
                  <Image src={client.logo} alt="" width={64} height={64} className="size-16 flex-none object-cover [clip-path:inset(2px_round_14px)]" />
                  <div>
                    <h2 className="text-[length:clamp(28px,2.8vw,38px)]">{client.client}</h2>
                    <p className="mt-1.5 text-base leading-[1.4] text-mute">{client.about}</p>
                  </div>
                </div>
                <h3 className="mt-[26px] mb-2 text-base font-semibold tracking-normal">{cases.before}</h3>
                <p className="max-w-[54ch] text-mute">{client.before}</p>
                <h3 className="mt-[26px] mb-2 text-base font-semibold tracking-normal">{cases.did}</h3>
                <TickList items={client.work} />
                {client.note && <p className="mt-4 max-w-[54ch] text-[15px] text-mute">{client.note}</p>}
                {client.quote && (
                  <figure className="mt-[30px] border-l-[3px] border-amber pl-5">
                    <blockquote className="max-w-[40ch] text-xl leading-[1.35] font-medium tracking-[-0.015em]">“{client.quote.text}”</blockquote>
                    <figcaption className="mt-2.5 text-[15px] text-mute"><strong className="font-semibold text-ink">{client.quote.person}</strong>, {client.quote.role}</figcaption>
                  </figure>
                )}
                <Link href={`/work/${client.slug}`} className="link-more mt-7 inline-block">
                  {cases.readMore}<span className="sr-only"> of {client.client}</span>
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-[clamp(56px,7vw,96px)] bg-soft">
        <div className="shell grid grid-cols-2 gap-x-[72px] gap-y-10 py-16 max-md:grid-cols-1">
          {words.next.map((item) => (
            <div key={item.title}>
              <h2 className="text-band">{item.title}</h2>
              <p className="mt-3 mb-5 max-w-[42ch] text-sub text-mute">{item.text}</p>
              <Link href={item.href} className="link-more">{item.link}</Link>
            </div>
          ))}
        </div>
      </section>

      <ContactPanel title={words.end.title} text={words.end.text} />
    </>
  );
}
