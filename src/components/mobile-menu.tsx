"use client";

import { Dialog } from "radix-ui";
import { useState } from "react";
import { site } from "@/content/site";
import { NavLink } from "./nav-link";

const links = [{ href: "/", label: "Home" }, ...site.nav, { href: "/contact", label: "Contact us" }];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="min-h-12 px-2 font-semibold md:hidden">Menu</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content aria-describedby={undefined} className="on-dark fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink px-gutter py-4 text-white">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <Dialog.Close className="min-h-12 self-end px-2 font-semibold">Close</Dialog.Close>
          <nav aria-label="Mobile" className="mt-6 flex flex-col items-start gap-4">
            {links.map((item) => (
              <NavLink key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-h2 font-medium">
                {item.label}
              </NavLink>
            ))}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
