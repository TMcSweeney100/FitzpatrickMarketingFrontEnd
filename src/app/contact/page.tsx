import type { Metadata } from "next";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { EnquiryForm } from "@/components/enquiry-form";
import { LogoMark } from "@/components/logo-mark";
import { WaitingOnFinn } from "@/components/waiting-on-finn";
import { contact } from "@/content/contact";
import { finn } from "@/content/finn";

export const metadata: Metadata = { title: contact.title, description: contact.description };

/** Mock-up: docs/mockups/contact.html. A dark frame holds the headline and the form, which is a sheet of paper inside it. */
export default function ContactPage() {
  return (
    <>
      <section className="bg-soft pt-header pb-[clamp(56px,6vw,88px)]">
        <div className="shell max-sm:px-2">
          <div className="rounded-[28px] bg-ink p-2.5 text-white shadow-[0_30px_60px_-34px_#11131780] max-sm:rounded-3xl max-sm:p-2">
            {/* on-dark here only: on the whole frame, the white form would get white focus rings */}
            <div className="on-dark relative overflow-hidden rounded-[19px] px-[clamp(24px,3.6vw,46px)] pt-[clamp(36px,3.8vw,54px)] pb-[clamp(34px,3.4vw,48px)] max-sm:rounded-[17px] max-sm:px-3.5 max-sm:pt-8 max-sm:pb-[30px]">
              <LogoMark className="absolute -top-[46px] -right-5 h-[500px] w-[330px] text-[#2b2f38] max-md:-top-[30px] max-md:h-[400px] max-md:w-[264px] max-sm:-top-[34px] max-sm:-right-[34px] max-sm:h-[262px] max-sm:w-[173px]" />
              <h1 className="relative text-[length:clamp(52px,7.2vw,104px)] leading-[0.94] tracking-[-0.05em]">{contact.heading}</h1>
              <div className="relative mt-[clamp(26px,2.6vw,36px)] flex flex-wrap items-center gap-x-7 gap-y-5 max-lg:max-w-[640px]">
                <ContactButtons />
                <div className="**:data-waiting-on-finn:px-4 **:data-waiting-on-finn:py-[7px] **:data-waiting-on-finn:text-[15px] **:data-waiting-on-finn:leading-[1.35]">
                  <WaitingOnFinn item={finn.ringHours} />
                </div>
              </div>
            </div>
            {/* "Email us" links here. tabIndex moves focus too, so Tab goes to the first field */}
            <section
              id="enquiry"
              tabIndex={-1}
              aria-label="Enquiry form"
              className="scroll-mt-6 rounded-[19px] bg-white px-[clamp(24px,3.6vw,46px)] pt-[clamp(28px,3.4vw,50px)] pb-[clamp(26px,2.8vw,38px)] text-ink outline-none max-sm:rounded-[17px] max-sm:px-4 max-sm:pt-7 max-sm:pb-[26px]"
            >
              <EnquiryForm />
            </section>
          </div>
        </div>
      </section>

      <section className="shell grid grid-cols-[4fr_8fr] gap-x-[72px] gap-y-8 py-section max-md:grid-cols-1">
        <div>
          <h2>{contact.unsure.heading}</h2>
          <Link href="/work" className="link-more mt-6 inline-block">{contact.unsure.link}</Link>
        </div>
        <dl>
          {contact.unsure.questions.map(({ question, answer }) => (
            <div key={question} className="border-t border-line py-[26px] first:border-0 first:pt-0">
              <dt className="text-[length:clamp(23px,2.1vw,30px)] leading-[1.2] font-medium tracking-[-0.025em]">{question}</dt>
              <dd className="mt-2.5 max-w-[56ch] text-[19px] text-mute">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
