"use client";

import { useEffect, useRef } from "react";
import styles from "./joined-dots.module.css";

type Job = { title: string; text?: string };
type Result = { figure: string; label: string };

/** How far each dot sits above or below the line's start, so the line wanders like the logo's. */
const heights = [56, 8, 64, 20, 58];

/**
 * One dot per job, joined by a line that ends at the result. The line is drawn in the browser,
 * because where the dots land depends on the screen's columns. Below 900px it's a straight line instead.
 */
export function JoinedDots({ jobs, result }: { jobs: Job[]; result?: Result }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPolylineElement>(null);

  useEffect(() => {
    const box = root.current;
    if (!box) return;
    const join = () => {
      const points = [...box.querySelectorAll<HTMLElement>("li")].map((li) => {
        const radius = li.dataset.won ? 22 : 11;
        return `${li.offsetLeft + radius},${Number(li.dataset.y) + 11}`;
      });
      line.current?.setAttribute("points", points.join(" "));
    };
    join();
    const watcher = new ResizeObserver(join);
    watcher.observe(box);
    return () => watcher.disconnect();
  }, []);

  const columns = `repeat(${jobs.length}, 1fr)${result ? " 1.45fr" : ""}`;
  return (
    <div ref={root} className={styles.path}>
      <svg className={styles.line} aria-hidden="true"><polyline ref={line} fill="none" stroke="#fff" strokeWidth="3" /></svg>
      <ol style={{ gridTemplateColumns: columns }}>
        {jobs.map((job, index) => {
          const y = heights[index % heights.length];
          return (
            <li key={job.title} data-y={y} style={{ "--y": y } as React.CSSProperties}>
              <h3>{job.title}</h3>
              {job.text && <p>{job.text}</p>}
            </li>
          );
        })}
        {result && (
          <li className={styles.won} data-won="true" data-y={14} style={{ "--y": 14 } as React.CSSProperties}>
            <b>{result.figure}</b>
            <p>{result.label}</p>
          </li>
        )}
      </ol>
    </div>
  );
}
