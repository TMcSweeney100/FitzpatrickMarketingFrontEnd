import { site } from "@/content/site";
import { ButtonLink } from "./button-link";

const ways = [
  { label: "Call", text: site.phone.display, href: site.phone.href },
  { label: "WhatsApp", text: site.phone.display, href: site.whatsapp },
  { label: "Email", text: site.email, href: `mailto:${site.email}` },
];

/** The dark panel at the end of most pages. Mock-up: .end */
export function ContactPanel({ title, text = "Tell us about your business and we’ll tell you what we’d do, in plain English." }: { title: string; text?: string }) {
  return (
    <div className="shell mt-gap">
      <section className="on-dark grid grid-cols-[1.3fr_1fr] items-center gap-10 rounded-3xl bg-ink p-[clamp(32px,6vw,80px)] text-white max-md:grid-cols-1">
        <div>
          <h2>{title}</h2>
          <p className="mt-4 max-w-[40ch] text-dim">{text}</p>
          <ButtonLink href={site.enquiry} className="mt-[30px]">Send us a message</ButtonLink>
        </div>
        <dl className="grid gap-[22px]">
          {ways.map((way) => (
            <div key={way.label}>
              <dt className="text-[15px] text-dim">{way.label}</dt>
              <dd className="text-[length:clamp(19px,1.8vw,24px)] font-medium tracking-[-0.015em] wrap-anywhere max-md:text-[length:min(19px,4.5vw)]">
                <a href={way.href} className="hover:underline hover:decoration-amber hover:underline-offset-[5px]">{way.text}</a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
