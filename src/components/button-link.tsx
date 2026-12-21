import Link from "next/link";
import type { ComponentProps } from "react";

/* Mock-up: .btn. Amber is the main button; one per screen. */
const looks = {
  amber: "bg-amber text-ink",
  ink: "bg-ink text-white",
  outline: "shadow-[inset_0_0_0_1.5px_currentColor]",
};

type Look = keyof typeof looks;

export const buttonClass = (look: Look = "amber", small = false) =>
  `inline-flex items-center justify-center rounded-xl font-semibold ${small ? "h-[42px] px-[18px] text-[15px]" : "h-[52px] px-6 text-base"} ${looks[look]}`;

type Props = ComponentProps<"a"> & { href: string; look?: Look; small?: boolean };

export function ButtonLink({ href, look, small, className = "", ...props }: Props) {
  const classes = `${buttonClass(look, small)} ${className}`;
  // Next's Link ignores a second click on the same "#" address, so those use a normal link.
  const useLink = href.startsWith("/") && !href.includes("#");
  return useLink ? <Link href={href} className={classes} {...props} /> : <a href={href} className={classes} {...props} />;
}
