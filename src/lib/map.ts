export type LatLng = { lat: number; lng: number };
export type Point = { x: number; y: number };

/** The area the Our Work map shows. The land and water in docs/mockups/our-work.html are drawn to fit it. */
const BOUNDS = { north: 53, south: 52.4, west: -9.45, east: -8.15 };

export const MAP_WIDTH = 640;
/** Taller than the plain ratio, because a degree of longitude is shorter than a degree of latitude this far north. */
export const MAP_HEIGHT = 488;

export function project({ lat, lng }: LatLng): Point {
  return {
    x: ((lng - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * MAP_WIDTH,
    y: ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * MAP_HEIGHT,
  };
}

/** An SVG path through the places, in the order given. */
export function toPath(places: LatLng[]): string {
  return places
    .map(project)
    .map(({ x, y }, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
}
