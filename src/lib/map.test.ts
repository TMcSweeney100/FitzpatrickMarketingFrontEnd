import { describe, expect, it } from "vitest";
import { work } from "@/content/work";
import { MAP_HEIGHT, MAP_WIDTH, project } from "./map";

describe("project", () => {
  it("puts each client where the approved mock-up draws it", () => {
    const killaloe = project({ lat: 52.807, lng: -8.443 });
    expect(Math.round(killaloe.x)).toBe(496);
    expect(Math.round(killaloe.y)).toBe(157);
  });

  it.each(work.map((item) => [item.client, item.place] as const))("keeps %s on the map", (_client, place) => {
    const { x, y } = project(place);
    expect(x).toBeGreaterThan(0);
    expect(x).toBeLessThan(MAP_WIDTH);
    expect(y).toBeGreaterThan(0);
    expect(y).toBeLessThan(MAP_HEIGHT);
  });
});
