import type { Metadata } from "next";
import { Host_Grotesk, Young_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host" });
/** Only the made-up bakery uses it, so it isn't preloaded. */
const young = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: websites for local businesses`, template: `%s | ${site.name}` },
  description: "We get small and rural businesses around Limerick online: a website, Google and social pages, set up for you.",
  openGraph: { siteName: site.name, locale: "en_IE", type: "website" },
};

/** Tells Google who and where the business is. */
const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  telephone: site.phone.href.replace("tel:", ""),
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Limerick", addressCountry: "IE" },
  sameAs: site.social.map((item) => item.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IE" className={`${host.variable} ${young.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </body>
    </html>
  );
}
