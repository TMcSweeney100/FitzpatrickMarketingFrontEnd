import type { Metadata } from "next";
import { ContactButtons } from "@/components/contact-buttons";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = { title: "Contact us", description: "Ring, WhatsApp, email or send us a message." };

/** No mock-up yet, so it's built from the shared parts: the Get Online hero, with the form beside it. */
export default function ContactPage() {
  return (
    <section className="bg-soft pt-header">
      <div className="shell grid grid-cols-[1fr_1.08fr] items-start gap-14 pt-11 pb-section max-md:grid-cols-1">
        <div>
          <h1>Get in touch.</h1>
          <p className="mt-6 mb-8 max-w-[38ch] text-lead text-mute">
            Ring or WhatsApp us. Or fill in the form when it suits you, and we’ll get back to you.
          </p>
          <ContactButtons />
        </div>
        {/* "Email us" links here. tabIndex moves focus too, so Tab goes to the first field */}
        <section id="enquiry" tabIndex={-1} aria-label="Enquiry form" className="scroll-mt-6 rounded-3xl bg-white p-9 shadow-lift outline-none max-sm:p-6">
          <EnquiryForm />
        </section>
      </div>
    </section>
  );
}
