import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AmberLine } from "@/components/amber-line";
import motion from "@/components/amber-line.module.css";
import { ContactButtons } from "@/components/contact-buttons";
import { ContactPanel } from "@/components/contact-panel";
import { HeroStage, InstagramPicture, MenuPicture, Roads, SearchPicture } from "@/components/drawings/bakery";
import { Sprite } from "@/components/drawings/sprite";
import { home } from "@/content/home";
import { work } from "@/content/work";

export const metadata: Metadata = { title: { absolute: `Fitzpatrick Marketing: ${home.title}` }, description: home.description };

const pictures = [MenuPicture, SearchPicture, InstagramPicture];
const quoted = work.find((client) => client.slug === home.work.quoteFrom);

/** Mock-up: docs/mockups/home.html (the version marked data-v="1"). */
export default function HomePage() {
  return (
    <>
      <Sprite />

      <section className="relative overflow-hidden pt-header">
        <Roads />
        <div className="shell relative grid min-h-[640px] grid-cols-[1fr_1.05fr] items-center gap-10 pt-[30px] pb-[70px] max-md:min-h-0 max-md:grid-cols-1 max-md:gap-11 max-md:pt-6 max-md:pb-14">
          <div>
            <h1>{home.hero.heading}</h1>
            <p className="mt-6 mb-8 max-w-[38ch] text-lead text-mute">{home.hero.lead}</p>
            <ContactButtons />
          </div>
          <HeroStage />
        </div>
      </section>

      <div className="shell flex flex-wrap items-center justify-between gap-5 py-[38px] text-base text-mute max-md:justify-start">
        <div className="max-md:w-full">{home.logosLabel}</div>
        {work.map((client) => (
          <span key={client.slug} className="flex items-center gap-[11px] font-medium text-ink">
            <Image src={client.logo} alt="" width={40} height={40} className="size-10 object-cover [clip-path:inset(1.5px_round_9px)]" />
            {client.shortName ?? client.client}
          </span>
        ))}
      </div>

      <section className="bg-soft py-section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2>{home.offer.heading}</h2>
            <Link href="/get-online" className="link-more">{home.offer.link}</Link>
          </div>
          <p className="mt-4 max-w-[56ch] text-sub text-mute">{home.offer.sub}</p>
          <div className="mt-[52px] grid grid-cols-3 gap-7 max-md:grid-cols-1">
            {home.offer.items.map((item, index) => {
              const Picture = pictures[index];
              return (
                <div key={item.title}>
                  <Picture />
                  <h3>{item.title}</h3>
                  <p className="mt-1.5 max-w-[34ch] text-mute">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink py-section text-white">
        <div className="shell">
          <h2>{home.how.heading}</h2>
          <AmberLine>
            <ol className="mt-14 grid grid-cols-4 gap-9 max-md:grid-cols-1 max-md:gap-[34px]">
              {home.how.steps.map((step, index) => (
                <li
                  key={step.title}
                  style={{ "--i": index } as CSSProperties}
                  className={`${motion.step} relative max-md:pl-[76px] not-last:before:absolute not-last:before:top-6 not-last:before:-right-9 not-last:before:left-[52px] not-last:before:h-1 not-last:before:bg-amber not-last:before:content-[''] max-md:not-last:before:top-[52px] max-md:not-last:before:right-auto max-md:not-last:before:-bottom-[34px] max-md:not-last:before:left-6 max-md:not-last:before:h-auto max-md:not-last:before:w-1`}
                >
                  <b className={`${motion.number} relative z-[1] mb-6 grid size-[52px] place-items-center rounded-full bg-amber text-[22px] font-semibold text-ink max-md:absolute max-md:top-0 max-md:left-0 max-md:mb-0`}>{index + 1}</b>
                  <h3>{step.title}</h3>
                  <p className="mt-2 max-w-[26ch] text-dim max-md:max-w-none">{step.text}</p>
                </li>
              ))}
            </ol>
          </AmberLine>
        </div>
      </section>

      <section id="work" className="shell py-section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2>{home.work.heading}</h2>
          <Link href="/work" className="link-more">{home.work.link}</Link>
        </div>
        <div className="mt-[52px] grid grid-cols-[5fr_7fr] gap-14 max-md:grid-cols-1 max-md:gap-7">
          {quoted?.quote && (
            <figure className="flex flex-col justify-between gap-12 rounded-[22px] bg-amber p-10 max-md:p-7">
              <blockquote className="text-[length:clamp(28px,2.9vw,40px)] leading-[1.14] font-medium tracking-[-0.03em] text-balance">
                “{quoted.quote.text}”
              </blockquote>
              <figcaption className="flex items-center gap-3.5 text-base leading-[1.35]">
                <Image src={quoted.logo} alt="" width={60} height={60} className="size-[60px] flex-none object-cover [clip-path:inset(2px_round_13px)]" />
                <span>
                  <strong className="font-semibold">{quoted.quote.person}</strong>
                  <br />
                  {quoted.quote.role}, {quoted.client}
                </span>
              </figcaption>
            </figure>
          )}
          <div>
            {work.map((client) => (
              <Link
                key={client.slug}
                href={`/work/${client.slug}`}
                className="group grid grid-cols-[60px_1fr_auto] items-center gap-[22px] border-t border-line py-7 first:border-0 first:pt-2 last:pb-2 max-md:grid-cols-[52px_1fr] max-md:gap-x-4 max-md:gap-y-1.5 max-md:first:pt-5"
              >
                <Image src={client.logo} alt="" width={60} height={60} className="size-[60px] flex-none object-cover [clip-path:inset(2px_round_13px)] max-md:size-[52px]" />
                <div>
                  <h3 className="group-hover:underline group-hover:decoration-amber group-hover:decoration-[3px] group-hover:underline-offset-[5px]">{client.client}</h3>
                  <p className="mt-0.5 leading-[1.4] text-mute">{client.result.label}</p>
                </div>
                <b className="block text-right text-[length:clamp(40px,4.2vw,58px)] leading-none font-medium tracking-[-0.05em] whitespace-nowrap max-md:order-3 max-md:col-start-2 max-md:text-left">{client.result.figure}</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft">
        <div className="shell grid grid-cols-[4fr_6fr_auto] items-center gap-10 py-14 max-md:grid-cols-1 max-md:gap-[18px]">
          <h2 className="text-band">{home.pair.heading}</h2>
          <p className="max-w-[54ch] text-sub text-mute">{home.pair.text}</p>
          <Link href="/marketing" className="link-more">{home.pair.link}</Link>
        </div>
      </section>

      <ContactPanel title={home.end.title} />
    </>
  );
}
