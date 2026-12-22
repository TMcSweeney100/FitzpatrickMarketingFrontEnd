import { finn } from "./finn";

/** Words for Get Online. Mock-up: docs/mockups/get-online.html. Finn's answers come from finn.ts. */
export const getOnline = {
  title: "Get online",
  description: "We set up your website, Google listing and Facebook and Instagram pages for you, so customers around Limerick can find you.",
  hero: {
    heading: "Be there when people look you up.",
    lead: "Customers go online for your number, your hours and the way to your door. We put all three where they’ll find them.",
  },
  look: {
    find: "oakfield bakery",
    before: { title: "Before", sub: "They go elsewhere" },
    after: { title: "After", sub: "They ring you" },
    note: "Oakfield Bakery is made up, to show you what you’d get.",
  },
  journey: {
    heading: "From a quick search to your front door",
    sub: "Say someone nearby needs a birthday cake for Saturday. Here’s how the three things we set up bring them to Oakfield Bakery.",
  },
  setUp: "What we set up",
  google: {
    title: "They find you on Google",
    text: "They search for a birthday cake nearby. Your listing shows your number, your hours and the way to your door.",
    ticks: ["Your name, number and address", "Opening hours, bank holidays too", "Photos of the place and what you sell", "Buttons to call you or get directions"],
  },
  web: {
    title: "They look through your website",
    text: "They can see what you do, what it costs and how to get in touch, even when you’re closed.",
    ticks: ["Pages for what you do and how to find you", "Your prices, if you want them shown", "A simple way to order, book or ask a question", "Easy to read and use on any phone"],
    example: "The bakery is only an example. Yours would be all about your business.",
  },
  social: {
    title: "They follow you and come back",
    text: "They liked the cake, so they follow you. Next time you post, you’re the first place they think of.",
    ticks: ["Facebook and Instagram set up properly", "The same name, photos and hours everywhere", "We show you how to post and answer messages"],
  },
  how: {
    heading: "How it works, and who does what",
    columns: ["What we do", "What you do"],
    steps: [
      { title: "You get in touch", we: "Ask what you do and what you’d like more of.", you: "Call, WhatsApp or email us. A few words is plenty." },
      { title: "We call out to you", we: "See the place, ask questions and take photos.", you: "Show us around and tell us your opening hours." },
      { title: "You check it", we: "Build it all, then show you before anyone else sees it.", you: "Tell us what isn’t right and we’ll change it." },
      { title: "You’re online", we: "Switch it on and show you how it all works.", you: "Answer the phone." },
    ],
    long: { title: "How long does it take?", item: finn.timescale },
  },
  questions: [
    { question: "How much does it cost?", answer: finn.websitePrice },
    { question: "I get my work by word of mouth. Do I need this?", answer: "Word of mouth is the best there is. But when someone’s told about you, they’ll often look you up before they ring. This makes sure they find the right number." },
    { question: "Isn’t a Facebook page enough?", answer: "It’s a good start, but not everyone uses Facebook. Plenty of people go straight to Google, and a website answers their questions in one place." },
    { question: "I’m no good with computers. Does that matter?", answer: "Not at all. We set everything up, then show you how it works in plain English." },
    { question: "What do I need to have ready?", answer: "Your phone number, your opening hours and a rough idea of what you’d like people to know. We’ll ask you about the rest." },
    { question: "Who owns the website when it’s done?", answer: finn.ownership },
  ],
  seen: { heading: "Who we’ve worked with", link: "See our work" },
  end: { title: "Let’s get you online." },
};
