const NODES = [
  [395, 190, 28], [548, 175, 21], [709, 161, 23], [418, 455, 30], [538, 457, 21],
  [633, 460, 22], [396, 562, 20], [356, 682, 28], [296, 826, 20],
] as const;

/** The joined-dots F, redrawn as a vector from mainLogov3.png. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="260 125 485 735" className={className} aria-hidden="true" fill="currentColor">
      <path
        d="M709 161 395 190 418 455 633 460M418 455 396 562 356 682 296 826"
        fill="none"
        stroke="currentColor"
        strokeWidth="21"
      />
      {NODES.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
      ))}
    </svg>
  );
}
