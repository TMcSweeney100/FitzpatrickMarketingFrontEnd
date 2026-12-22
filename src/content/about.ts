import type { Photo } from "./types";

/** Words for About. Mock-up: docs/mockups/about.html. Never name or show Tim here. Client facts come from work.ts. */
export const about = {
  title: "About",
  description: "Meet Finn, who helps small businesses around Limerick and Clare get online and get busier, in plain English.",
  hero: {
    first: "Meet",
    second: "Finn.",
    lead: "He runs Fitzpatrick Marketing. He gets small businesses around Limerick and Clare online, then helps them get busier.",
    reach: "Local, and easy to get hold of.",
    soon: "Drawing for now. A photo of Finn goes here",
  },
  photo: { alt: "", shot: "Finn, natural light, portrait shape, face near the middle" } satisfies Photo,
  why: {
    heading: "Why he does this",
    big: "Plenty of agencies will take your budget. Very few start from where you are, or leave you able to run things yourself.",
    text: "Finn started Fitzpatrick Marketing to be the practical, human kind. It’s for owners who know they should be doing more online, but don’t know where to start.",
  },
  local: {
    heading: "We’re just down the road",
    text: [
      "We’re based in Limerick, and the four businesses we’ve worked with so far are all in Limerick and Clare. We can call out, see the place and ask questions before we start.",
      "Pick a town to see what we did there.",
    ],
    you: { ga: "Do bhaile", en: "Your town", text: "Tell us where you are" },
  },
  plain: {
    heading: ["We’ll talk to you", "in plain English"],
    text: "Marketing is full of words nobody needs. If we ever slip into one, stop us.",
    words: [
      { word: "SEO", means: "Coming up when people search on Google" },
      { word: "ROAS", means: "What you got back for every €1 spent on ads" },
      { word: "Conversions", means: "People who rang, booked or bought" },
      { word: "Engagement", means: "People liking, commenting and sharing" },
      { word: "Content calendar", means: "What we’ll post, and when" },
      { word: "KPIs", means: "The few numbers worth watching" },
    ],
  },
  said: {
    heading: "What he’s like to work with",
    link: "See what changed for them",
    quotes: [
      { slug: "daffys-bar", text: "He helped us rebuild our Facebook and other accounts fast." },
      { slug: "west-lake", text: "It was a hands on approach and what we have learned for next season will be invaluable." },
      { slug: "basecamp", text: "I couldn’t recommend Fitzpatrick Marketing enough." },
    ],
  },
  end: {
    title: "Tell Finn about your business.",
    text: "What you do, where you are, and what you’d like more of. A few lines is plenty.",
  },
};
