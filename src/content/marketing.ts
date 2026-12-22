import { finn } from "./finn";
import type { Photo } from "./types";

/** Words for Marketing. Mock-up: docs/mockups/marketing.html. Client facts come from work.ts. */
export const marketing = {
  title: "Marketing",
  description: "Social media, photos and video, Google, ads and email for small businesses around Limerick. We plan it, do it and show you how it went.",
  hero: {
    lines: ["Fill the", "quiet days."],
    lead: "You’re online already. We’ll help you get busier, with social media, photos and video, Google, ads and email.",
  },
  /** A made-up week. `was` is already booked, `new` links to the service that brought it in, `off` is the day off. */
  diary: {
    hours: [
      { label: "9am", row: 2 },
      { label: "11am", row: 4 },
      { label: "1pm", row: 6 },
      { label: "3pm", row: 8 },
    ],
    days: [
      { name: "Mon", slots: [{ kind: "was", row: 2, span: 1 }, { kind: "new", row: 4, span: 2, title: "New enquiry", how: "Saw you on Google", to: "google" }] },
      { name: "Tue", slots: [{ kind: "new", row: 1, span: 2, title: "New booking", how: "Saw your ad", to: "ads" }, { kind: "was", row: 4, span: 1 }, { kind: "new", row: 6, span: 2, title: "New customer", how: "Saw your post", to: "social" }] },
      { name: "Wed", slots: [{ kind: "new", row: 2, span: 2, title: "New order", how: "Got your email", to: "email" }, { kind: "new", row: 5, span: 2, title: "New booking", how: "Saw your video", to: "photos" }] },
      { name: "Thu", slots: [{ kind: "was", row: 1, span: 2 }, { kind: "new", row: 4, span: 2, title: "New enquiry", how: "Saw you on Google", to: "google" }, { kind: "was", row: 7, span: 1 }] },
      { name: "Fri", slots: [{ kind: "was", row: 1, span: 2 }, { kind: "was", row: 3, span: 1 }, { kind: "was", row: 5, span: 3 }] },
      { name: "Sat", slots: [{ kind: "was", row: 1, span: 3 }, { kind: "was", row: 4, span: 2 }, { kind: "was", row: 6, span: 2 }] },
      { name: "Sun", slots: [{ kind: "off", row: 1, span: 8 }] },
    ],
    key: "A made-up week, to show you the idea. Pick an amber one to see how it got there.",
  },
  tiles: {
    heading: "Which of these sounds like you?",
    sub: "You might not need all six. Tell us what’s bothering you and we’ll tell you what we’d do about it.",
    note: "Oakfield Bakery is made up, to show you what you’d get. We work with all kinds of businesses.",
    social: { title: "You never get time to post", lead: "Social media.", text: "We plan your posts, make them and put them up on Facebook and Instagram, so there’s always something new when people look." },
    photos: { title: "Your photos don’t do you justice", lead: "Photos and video.", text: "We come to you and take good photos and short videos of your place and your work. Use them in your posts, your ads and on your website." },
    google: { title: "Others come up before you on Google", lead: "Being found on Google.", text: "We work on your listing and your website, so more people nearby see you when they search for what you do." },
    ads: { title: "You’ve quiet days to fill", lead: "Ads.", text: "We put you in front of people who are close enough to call in, on Facebook, Instagram and Google. Run them for the days you need and stop when you’re full." },
    email: { title: "People come once and forget about you", lead: "Email.", text: "We write to customers who’ve said they’d like to hear from you, when there’s something worth telling them. A new season, a quiet week, an offer." },
    training: { title: "You’d rather do it yourself", lead: "Training.", text: "We’ll show you and your staff how it’s done, so you can keep it going without us.", item: finn.training },
  },
  /** The video and three photos in the "photos" panel. The drawings hold the place until Finn's own arrive. */
  photos: [
    { alt: "A short video of kids kayaking on a lake", shot: "A 20-second video of an activity at a client’s place, landscape" },
    { alt: "Patterned tiles being laid", shot: "A close-up of work in progress at a client’s place, landscape" },
    { alt: "A bunch of flowers", shot: "A close-up of a product at a client’s place, landscape" },
    { alt: "Dough and a rolling pin on a floured worktop", shot: "A close-up of someone at work at a client’s place, landscape" },
  ] satisfies Photo[],
  results: {
    heading: "How it’s worked for others",
    link: "See all our work",
    /** The quote on amber, and the two shown beneath it. */
    feature: "west-lake",
    also: ["basecamp", "daffys-bar"],
  },
  how: {
    heading: "How it works, month by month",
    sub: "You run the business. We keep this going in the background.",
    steps: [
      { title: "We make a plan", text: "You tell us what you’d like more of. We tell you what we’d do that month." },
      { title: "You say yes", text: "You see it before anyone else does. We’ll change what isn’t right." },
      { title: "We do the work", text: "The photos, posts, ads and emails all go out on time." },
      { title: "We show you how it went", text: "You get a short report, then we plan the next month." },
    ],
    report: {
      title: "What’s in the report",
      items: ["How many people called, messaged or booked", "Which posts, ads or emails brought them in", "What you spent on ads", "What we’d change next month"],
    },
  },
  questions: [
    { question: "How much does it cost?", answer: finn.marketingPrice },
    { question: "Can I pick just one?", answer: finn.oneService },
    { question: "Am I tied in?", answer: finn.tiedIn },
    { question: "How soon will I notice a difference?", answer: "It depends on what we do. Ads can bring people in quickly, because they’re seen as soon as they go up. Social media and Google take longer, because they build bit by bit." },
    { question: "Do I have to be in the videos?", answer: "Only if you’d like to be. Your place and your work can do the talking." },
    { question: "I tried ads before and got nothing from them. Why would this be different?", answer: "It’s often down to who saw the ad and what it asked them to do. Show us what you ran and we’ll tell you honestly what we’d change." },
  ],
  start: {
    heading: "Not online yet?",
    text: "Start there. We’ll set up your website, your Google listing and your social pages, then help you get busier.",
    link: "See how we get you online",
  },
  end: { title: "Let’s get you busier." },
};
