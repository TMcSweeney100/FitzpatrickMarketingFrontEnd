"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./amber-line.module.css";

/**
 * Plays the amber line inside it once, when half of it is on screen.
 * This only says when. What moves, and how, is in amber-line.module.css.
 */
export function AmberLine({ children, className = "" }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        watcher.disconnect();
      },
      { threshold: 0.5 },
    );
    watcher.observe(box.current);
    return () => watcher.disconnect();
  }, []);

  return <div ref={box} className={`${styles.box} ${seen ? styles.seen : ""} ${className}`}>{children}</div>;
}
