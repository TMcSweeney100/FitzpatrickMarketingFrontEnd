import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AmberLine } from "@/components/amber-line";
import { ContactButtons } from "@/components/contact-buttons";
import { ContactPanel } from "@/components/contact-panel";
import { RouteMap, SearchLook, SocialFeed, WebsitePages } from "@/components/drawings/get-online";
import { GetOnlineSprite } from "@/components/drawings/sprite";
import { Questions } from "@/components/questions";
import { TickList } from "@/components/tick-list";
import { WaitingOnFinn } from "@/components/waiting-on-finn";
import { getOnline as words } from "@/content/get-online";
import { work } from "@/content/work";

export const metadata: Metadata = { title: words.title, description: words.description };

/** The text beside a picture: a heading, a few words, and what we set up. Mock-up: .part */
function Part({ title, text, ticks, example }: { title: string; text: string; ticks: string[]; example?: string }) {
  return (
    <div>
      <h3 className="text-[length:clamp(28px,2.8vw,40px)] leading-[1.08] tracking-[-0.03em]">{title}</h3>
      <p className="mt-3.5 max-w-[44ch] text-sub text-mute">{text}</p>
      <h4 className="mt-[26px] mb-3 text-[17px] font-semibold">{words.setUp}</h4>
      <TickList items={ticks} />
      {example && <p className="mt-[18px] max-w-[44ch] text-[15px] text-mute">{example}</p>}
    </div>
  );
}

/** Mock-up: docs/mockups/get-online.html */
export default function GetOnlinePage() {
  const { how } = words;
  return (
    <>
      <GetOnlineSprite />

      <section className="bg-soft pt-header">
        <div className="shell grid grid-cols-[1fr_1.08fr] items-center gap-14 pt-11 pb-24 max-md:grid-cols-1 max-md:gap-12 max-md:pt-6 max-md:pb-16">
          <div>
            <h1>{words.hero.heading}</h1>
            <p className="mt-6 mb-8 max-w-[38ch] text-lead text-mute">{words.hero.lead}</p>
            <ContactButtons />
          </div>
          <SearchLook {...words.look} />
        </div>
      </section>

      <section className="py-section">
        <div className="shell">
          <h2>{words.journey.heading}</h2>
          <p className="mt-4 max-w-[56ch] text-sub text-mute">{words.journey.sub}</p>

          <div className="relative mt-14 overflow-hidden rounded-3xl bg-[#e9edf2] p-7 max-md:mt-10 max-md:overflow-visible max-md:rounded-none max-md:bg-transparent max-md:p-0">
            <AmberLine className="absolute inset-0 overflow-hidden max-md:relative max-md:h-[336px] max-md:rounded-[20px] max-md:bg-[#e9edf2]">
              <RouteMap className="absolute top-0 right-0 h-full w-[1184px] max-lg:w-[940px] max-md:-top-[50px] max-md:-right-[81px] max-md:h-[450px] max-md:w-[calc(100%+81px)]" />
            </AmberLine>
            <div className="relative w-[min(500px,46%)] rounded-[18px] bg-white p-9 max-md:w-auto max-md:rounded-none max-md:bg-transparent max-md:px-0 max-md:pt-7 max-md:pb-0">
              <Part {...words.google} />
            </div>
          </div>

          <div className="mt-[clamp(72px,8vw,112px)] grid grid-cols-[5fr_7fr] items-center gap-16 max-lg:gap-10 max-md:grid-cols-1">
            <Part {...words.web} />
            <WebsitePages />
          </div>
        </div>
      </section>

      <section className="bg-soft py-section">
        <div className="shell grid grid-cols-[7fr_5fr] items-center gap-[72px] max-lg:gap-11 max-md:grid-cols-1">
          <SocialFeed />
          <div className="max-md:order-first">
            <Part {...words.social} />
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink py-section text-white">
        <div className="shell">
          <h2>{how.heading}</h2>
          <div aria-hidden="true" className="mt-0 grid grid-cols-[52px_3.4fr_4fr_4fr] gap-x-8 pt-11 pb-3.5 font-semibold max-md:hidden">
            <span className="col-start-3">{how.columns[0]}</span>
            <span>{how.columns[1]}</span>
          </div>
          <ol className="max-md:mt-10">
            {how.steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[52px_3.4fr_4fr_4fr] items-start gap-x-8 gap-y-3 border-t border-rule py-[30px] max-md:grid-cols-[52px_1fr_1fr] max-md:gap-x-[22px] max-md:gap-y-1 max-sm:grid-cols-[52px_1fr]">
                <b className="grid size-[52px] place-items-center rounded-full bg-amber text-[22px] font-semibold text-ink">{index + 1}</b>
                <h3 className="pt-2.5 text-2xl max-md:col-span-2 max-md:col-start-2 max-sm:col-span-1">{step.title}</h3>
                {[
                  { label: how.columns[0], text: step.we },
                  { label: how.columns[1], text: step.you },
                ].map((cell) => (
                  <p key={cell.label} className="max-w-[34ch] pt-[11px] text-mist max-md:first-of-type:col-start-2 max-sm:col-start-2">
                    <small className="hidden text-[15px] font-semibold text-white max-md:block">{cell.label}</small>
                    {cell.text}
                  </p>
                ))}
              </li>
            ))}
          </ol>
          <div className="grid grid-cols-[52px_3.4fr_4fr_4fr] items-center gap-x-8 gap-y-3 border-t border-rule pt-9 max-md:grid-cols-1 max-md:gap-[18px]">
            <h3 className="col-[1/3] max-md:col-auto">{how.long.title}</h3>
            <div className="col-[3/5] max-md:col-auto">
              <WaitingOnFinn item={how.long.item} />
            </div>
          </div>
        </div>
      </section>

      <Questions items={words.questions} />

      <section className="bg-soft">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-7 py-[52px]">
          <h2 className="text-band">{words.seen.heading}</h2>
          <ul className="flex gap-2.5">
            {work.map((client) => (
              <li key={client.slug}>
                <Image src={client.logo} alt={client.client} width={64} height={64} className="block size-16 object-cover [clip-path:inset(2px_round_14px)]" />
              </li>
            ))}
          </ul>
          <Link href="/work" className="link-more">{words.seen.link}</Link>
        </div>
      </section>

      <ContactPanel title={words.end.title} />
    </>
  );
}
