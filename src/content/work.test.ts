import { expect, it } from "vitest";
import { work } from "./work";

it("gives every case study its own address", () => {
  expect(new Set(work.map((item) => item.slug)).size).toBe(work.length);
});

it("never claims the Basecamp website as our work", () => {
  const basecamp = work.find((item) => item.slug === "basecamp");
  expect(basecamp?.work.join(" ")).not.toMatch(/website|web design|UX/i);
});

it("describes every photo that has been added", () => {
  const photos = work.flatMap((item) => [item.cover, ...item.gallery]);
  expect(photos.filter((photo) => photo.src && !photo.alt)).toEqual([]);
});
