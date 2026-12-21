import type { Metadata } from "next";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell pt-header pb-section">
      <div className="pt-8">
        <h1>That page isn’t here.</h1>
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/" className="link-more">Back to the home page</Link>
          <Link href="/work" className="link-more">See our work</Link>
        </p>
        <div className="mt-10"><ContactButtons /></div>
      </div>
    </div>
  );
}
