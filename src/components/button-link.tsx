import Link from "next/link";
import type { ComponentProps } from "react";

/* Mock-up: .btn. Amber is the main button; one per screen. */
const looks = {
  amber: "bg-amber text-ink hover:bg-[#ffc04d] active:bg-[#f2a10f]",
  ink: "bg-ink text-white hover:bg-[#333843] active:bg-ink",
  outline: "shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-current/10 active:bg-current/20",
};

type Look = keyof typeof looks;

export const buttonClass = (look: Look = "amber", small = false) =>
  `inline-flex items-center justify-center rounded-xl font-semibold transition-[background-color,scale] duration-150 motion-safe:active:scale-[.97] ${small ? "h-[42px] px-[18px] text-[15px]" : "h-[52px] px-6 text-base"} ${looks[look]}`;

type Props = ComponentProps<"a"> & { href: string; look?: Look; small?: boolean };

export function ButtonLink({ href, look, small, className = "", ...props }: Props) {
  const classes = `${buttonClass(look, small)} ${className}`;
  // Next's Link ignores a second click on the same "#" address, so those use a normal link.
  const useLink = href.startsWith("/") && !href.includes("#");
  return useLink ? <Link href={href} className={classes} {...props} /> : <a href={href} className={classes} {...props} />;
}
