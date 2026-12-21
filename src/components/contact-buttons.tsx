import { site } from "@/content/site";
import { ButtonLink } from "./button-link";

/** Call, WhatsApp and email, at the top of every main page. Email opens the enquiry form. */
export function ContactButtons() {
  return (
    <div className="flex flex-wrap gap-2.5">
      <ButtonLink href={site.phone.href}>Call {site.phone.display}</ButtonLink>
      {/* Grouped, so neither is left alone on a line when they wrap */}
      <div className="flex gap-2.5">
        <ButtonLink href={site.whatsapp} look="outline">WhatsApp us</ButtonLink>
        <ButtonLink href={site.enquiry} look="outline">Email us</ButtonLink>
      </div>
    </div>
  );
}
