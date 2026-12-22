import type { StaticImageData } from "next/image";

/** A photo slot. Until `src` is added, the page shows a placeholder and `check:launch` fails. */
export type Photo = {
  src?: StaticImageData;
  /** Describes the picture for people who can't see it. */
  alt: string;
  /** What Finn needs to photograph for this slot. */
  shot: string;
};

/** Something only Finn can answer. Until `answer` is filled in, the page shows a "Waiting on Finn" box. */
export type Pending = { ask: string; answer?: string };

export type Figure = { figure: string; label: string };

/** One client. A new entry adds its story and map pin on Our Work, and its own page. */
export type CaseStudy = {
  /** Its page is /work/<slug>, and its story on Our Work is /work#<slug>. */
  slug: string;
  client: string;
  /** The h1 on its own page: the client's own result. */
  headline: string;
  /** For the logo strip on Home, where the full name is too long. */
  shortName?: string;
  /** What and where, as under the name on Our Work. */
  about: string;
  logo: StaticImageData;
  place: { lat: number; lng: number };
  /** The town's name in Irish and English, for the road sign on About. */
  town: { ga: string; en: string };
  /** The label on its map pin, and which side of the pin it sits. */
  tag: { label: string; text: string; side: "left" | "right" | "below" };
  /** The figure on Home and Marketing, in their wording. */
  result: Figure;
  /** The figures in front of its picture on Our Work. */
  figures: Figure[] | Pending;
  /** One line for search results and link previews. */
  summary: string;
  /** Finn's photo. Until then Our Work shows a drawing. */
  cover: Photo;
  gallery: Photo[];
  background: string[];
  before: string;
  work: string[];
  note?: string;
  results: string[];
  quote?: { text: string; person: string; role: string };
  /* Wording for its own page. All optional, so more can be added later. Without them the page uses `before` and `work`. */
  /** The heading over `background` and `before`. Default: "Before". */
  beforeHeading?: string;
  /** The heading over the joined dots. Default: "What we did". */
  didHeading?: string;
  /** One dot each, with a line under it. Default: each item in `work`, with no line. */
  jobs?: { title: string; text?: string }[];
  /** A second line from the same person, under the quote. */
  quoteMore?: string;
};
