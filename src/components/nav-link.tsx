"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** A menu link. The page you're on gets aria-current and an amber underline. */
export function NavLink({ href, className = "", ...props }: ComponentProps<typeof Link> & { href: string }) {
  const path = usePathname();
  const here = path === href || path.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={here ? "page" : undefined}
      className={`aria-[current=page]:underline aria-[current=page]:decoration-amber aria-[current=page]:decoration-3 aria-[current=page]:underline-offset-8 ${className}`}
      {...props}
    />
  );
}
