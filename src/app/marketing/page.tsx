import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactButtons } from "@/components/contact-buttons";
import { ContactPanel } from "@/components/contact-panel";
import { cx } from "@/components/drawings/cx";
import styles from "@/components/drawings/marketing.module.css";
import {
  AdCard, AdRings, EmailPicture, MarketingSprite, RankPicture, ShotDahlias, ShotDough, ShotTiles, ShotVideo, SocialPosts, TipsSheet,
} from "@/components/drawings/marketing";
import { PhotoSlot } from "@/components/photo-slot";
import { Questions } from "@/components/questions";
import { WaitingOnFinn } from "@/components/waiting-on-finn";
import { marketing as words } from "@/content/marketing";
import { work } from "@/content/work";

export const metadata: Metadata = { title: words.title, description: words.description };

const c = cx(styles);
const shots = [ShotVideo, ShotTiles, ShotDahlias, ShotDough];
const feature = work.find((client) => client.slug === words.results.feature);
const also = words.results.also.map((slug) => work.find((client) => client.slug === slug)).filter((client) => client !== undefined);

/** One panel's words: the owner's problem as the heading, then the service in bold. */
function Words({ title, lead, text, id }: { title: string; lead: string; text: string; id?: string }) {
  return (
    <div className={c("tx")}>
      <h3 id={id}>{title}</h3>
      <p><b>{lead}</b> {text}</p>
    </div>
  );
}

/** Mock-up: docs/mockups/marketing.html */
export default function MarketingPage() {
  const { tiles, how } = words;
  return (
    <>
      <MarketingSprite />

      <section className={`${c("hero")} pt-header`}>
        <div className={`shell ${c("top")}`}>
          <h1>{words.hero.lines[0]}<br />{words.hero.lines[1]}</h1>
          <div>
            <p className={c("lead")}>{words.hero.lead}</p>
            <ContactButtons />
          </div>
        </div>
        <div className="shell">
          <div className={c("diary")}>
            <div className={c("hours")} aria-hidden="true">
              <i />
              {words.diary.hours.map((hour) => (
                <span key={hour.label} style={{ gridRow: hour.row }}>{hour.label}</span>
              ))}
            </div>
            <div className={c("week")}>
              {words.diary.days.map((day) => (
                <div key={day.name} className={c("day")}>
                  <p className={c("dn")}>{day.name}</p>
                  {day.slots.map((slot, index) => {
                    const place = { "--r": slot.row, "--h": slot.span, "--i": index } as CSSProperties;
                    if (slot.kind === "new") {
                      return (
                        <a key={index} className={c("new")} href={`#${slot.to}`} style={place}>
                          {slot.title}<small>{slot.how}</small>
                        </a>
                      );
                    }
                    return <span key={index} className={c(slot.kind)} style={place}>{slot.kind === "off" ? "Day off" : "Booked"}</span>;
                  })}
                </div>
              ))}
            </div>
          </div>
          <p className={c("key")}>{words.diary.key}</p>
        </div>
      </section>

      <section className="py-section">
        <div className="shell">
          <h2>{tiles.heading}</h2>
          <p className="mt-4 max-w-[56ch] text-sub text-mute">{tiles.sub}</p>
          <div className={c("tiles")}>
            <article className={c("t social")} id="social">
              <Words {...tiles.social} />
              <SocialPosts />
            </article>

            <article className={c("t s photos")} id="photos">
              <div className={c("shots")}>
                {words.photos.map((photo, index) => {
                  const Drawing = shots[index];
                  return (
                    <PhotoSlot key={photo.shot} photo={photo} sizes="(min-width: 900px) 30vw, 100vw">
                      <Drawing />
                    </PhotoSlot>
                  );
                })}
              </div>
              <Words {...tiles.photos} />
            </article>

            <article className={c("t s google")} id="google">
              <Words {...tiles.google} />
              <RankPicture />
            </article>

            <article className={c("t ads")} id="ads">
              <Words {...tiles.ads} />
              <AdRings />
              <AdCard />
            </article>

            <article className={c("t email")} id="email">
              <Words {...tiles.email} />
              <EmailPicture />
            </article>

            <article className={c("t s training")} id="training">
              <div className={c("tx")}>
                <h3>{tiles.training.title}</h3>
                <p><b>{tiles.training.lead}</b> {tiles.training.text}</p>
                <div className="mt-[18px]"><WaitingOnFinn item={tiles.training.item} /></div>
              </div>
              <TipsSheet />
            </article>
          </div>
          <p className={c("key")}>{tiles.note}</p>
        </div>
      </section>

      <section id="work" className="shell mb-gap">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2>{words.results.heading}</h2>
          <Link href="/work" className="link-more">{words.results.link}</Link>
        </div>
        {feature?.quote && (
          <div className="grid grid-cols-[7fr_5fr] items-end gap-x-16 gap-y-12 rounded-3xl bg-amber p-[clamp(30px,5vw,64px)] max-md:grid-cols-1">
            <figure>
              <blockquote className="mb-11 text-[length:clamp(30px,3.7vw,52px)] leading-[1.08] font-medium tracking-[-0.035em] text-balance">“{feature.quote.text}”</blockquote>
              <figcaption className="flex items-center gap-3.5 text-base leading-[1.35]">
                <Image src={feature.logo} alt="" width={60} height={60} className="size-[60px] flex-none object-cover [clip-path:inset(2px_round_14px)]" />
                <span><strong className="font-semibold">{feature.quote.person}</strong><br />{feature.quote.role}, {feature.client}</span>
              </figcaption>
            </figure>
            <p className="text-[18px]">
              <b className="mb-[22px] -ml-[0.04em] block text-[length:clamp(96px,13vw,190px)] leading-[0.82] font-medium tracking-[-0.06em]">{feature.result.figure}</b>
              {feature.result.label}
            </p>
          </div>
        )}
        <ul className="mt-3.5 grid grid-cols-2 gap-x-16 max-md:mt-2 max-md:grid-cols-1">
          {also.map((client) => (
            <li key={client.slug} className="grid grid-cols-[60px_1fr_auto] items-center gap-5 py-[26px] max-md:not-first:border-t max-md:not-first:border-line max-sm:grid-cols-[52px_1fr_auto] max-sm:gap-3.5">
              <Image src={client.logo} alt="" width={60} height={60} className="size-[60px] object-cover [clip-path:inset(2px_round_14px)] max-sm:size-[52px]" />
              <div>
                <h3 className="max-sm:text-lg">{client.client}</h3>
                <p className="mt-0.5 leading-[1.4] text-mute">{client.result.label}</p>
              </div>
              <b className="text-[length:clamp(40px,4.2vw,58px)] leading-none font-medium tracking-[-0.04em] max-sm:text-4xl">{client.result.figure}</b>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${c("how")} on-dark py-section`}>
        <div className="shell">
          <h2>{how.heading}</h2>
          <p className={`${c("sub")} mt-4 max-w-[56ch] text-sub`}>{how.sub}</p>
          <div className={c("loop")}>
            <ol>
              {how.steps.map((step, index) => (
                <li key={step.title}>
                  <b>{index + 1}</b>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <div className={c("rep")}>
              <h3>{how.report.title}</h3>
              <ul className={c("ticks")}>
                {how.report.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Questions items={words.questions} />

      <section className="bg-soft">
        <div className="shell grid grid-cols-[4fr_5fr_auto] items-center gap-x-12 gap-y-5 py-14 max-md:grid-cols-1 max-md:justify-items-start">
          <h2 className="text-band">{words.start.heading}</h2>
          <p className="max-w-[48ch] text-mute">{words.start.text}</p>
          <Link href="/get-online" className="link-more">{words.start.link}</Link>
        </div>
      </section>

      <ContactPanel title={words.end.title} />
    </>
  );
}
