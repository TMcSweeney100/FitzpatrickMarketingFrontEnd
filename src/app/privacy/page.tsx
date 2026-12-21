import type { Metadata } from "next";
import { WaitingOnFinn } from "@/components/waiting-on-finn";
import { privacy } from "@/content/privacy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: privacy.title,
  description: "What we do with the details you send us through this site, who handles them and how to ask us to delete them.",
};

/** No mock-up: plain words in one column. Text still waiting on Finn shows the dashed box. */
export default function PrivacyPage() {
  return (
    <div className="shell pt-header pb-section">
      <div className="max-w-[65ch] pt-8">
        <h1>{privacy.title}</h1>
        {privacy.sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-sub">{section.title}</h2>
            <div className="mt-3 text-mute">
              {typeof section.text === "string" ? <p>{section.text}</p> : <WaitingOnFinn item={section.text} />}
            </div>
          </section>
        ))}
        <p className="mt-10">
          Email us at <a href={`mailto:${site.email}`} className="link">{site.email}</a>.
        </p>
      </div>
    </div>
  );
}
