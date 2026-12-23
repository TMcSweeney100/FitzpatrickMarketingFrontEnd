"use client";

import { useEffect, useState, type ReactNode } from "react";

/* `away` comes back for keyboard users too, as soon as Tab reaches a link inside it. */
const looks = {
  top: "",
  back: "bg-white shadow-[0_1px_0_var(--color-line)]",
  away: "bg-white -translate-y-full has-focus-visible:translate-y-0",
};

/** The bar at the top of every page. Scrolling down slides it away, scrolling up brings it back. */
export function ReturningBar({ children }: { children: ReactNode }) {
  const [look, setLook] = useState<keyof typeof looks>("top");

  useEffect(() => {
    let last = 0;
    function update() {
      const y = window.scrollY;
      if (y <= 0) setLook("top"); // phones go below 0 when the page bounces
      else if (Math.abs(y - last) < 6) return; // ignore a shaky thumb
      else setLook(y > last && y > 84 ? "away" : "back");
      last = y;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-10 transition-[translate,background-color,box-shadow] duration-250 ease-out motion-reduce:transition-none ${looks[look]}`}>
      {children}
    </header>
  );
}
