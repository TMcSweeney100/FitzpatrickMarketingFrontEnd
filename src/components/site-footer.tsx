import Link from "next/link";
import { site } from "@/content/site";

/** Mock-up: footer */
export function SiteFooter() {
  return (
    <footer className="shell flex flex-wrap justify-between gap-5 py-12 text-[15px] text-mute">
      <span>{site.name}, Limerick</span>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-[26px] gap-y-2.5 text-ink">
        {[...site.nav, { href: "/privacy", label: "Privacy" }].map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </nav>
      <a href={`mailto:${site.email}`}>{site.email}</a>
    </footer>
  );
}
