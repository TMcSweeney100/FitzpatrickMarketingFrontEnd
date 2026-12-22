/** Looks up several CSS-module class names at once: c("posts pic") */
export const cx = (styles: Record<string, string>) => (names: string) =>
  names.split(" ").map((name) => styles[name]).filter(Boolean).join(" ");
