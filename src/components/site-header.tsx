import Link from "next/link";
import { site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { LogoMark } from "./logo-mark";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

/** Mock-up: .bar. It sits over each page's first section, so every page starts with `pt-header`. */
export function SiteHeader() {
  return (
    <header className="shell absolute inset-x-0 top-0 z-10 flex h-header items-center justify-between">
      <Link href="/" className="flex items-center gap-2.5 text-[17px] leading-[1.05] font-semibold">
        <LogoMark className="h-[42px] w-7" />
        <span>Fitzpatrick <br />Marketing</span>
      </Link>
      <nav aria-label="Main" className="flex items-center gap-[30px] max-md:hidden">
        {site.nav.map((item) => (
          <NavLink key={item.href} href={item.href}>{item.label}</NavLink>
        ))}
        <ButtonLink href="/contact" look="ink" small>Contact us</ButtonLink>
      </nav>
      <MobileMenu />
    </header>
  );
}
