import basecamp from "@/images/logos/basecamp.png";
import daffys from "@/images/logos/daffys.png";
import essential from "@/images/logos/essential.png";
import westLake from "@/images/logos/west-lake.png";
import { finn } from "./finn";
import type { CaseStudy } from "./types";

/** Wording from docs/mockups/our-work.html and home.html. If they differ from this, the mock-ups win. */
export const work: CaseStudy[] = [
  {
    slug: "west-lake",
    town: { ga: "Cill Dalua", en: "Killaloe" },
    client: "West Lake Aqua Park",
    headline: "47% more sales for West\u00a0Lake Aqua\u00a0Park.",
    about: "Outdoor waterpark on Lough Derg, Killaloe, Co. Clare",
    logo: westLake,
    place: { lat: 52.807, lng: -8.443 },
    tag: { label: "West Lake Aqua Park", text: "47% more sales", side: "left" },
    result: { figure: "47%", label: "Increase in sales on the season before" },
    figures: [{ figure: "47%", label: "more sales than the season before" }],
    summary: "One plan for the whole season across social media, Google, radio and print.",
    cover: { alt: "", shot: "Kids jumping off the inflatables at West Lake, hills behind" },
    gallery: [
      { alt: "", shot: "A lifeguard on duty at West Lake" },
      { alt: "", shot: "Wide view of the park and Lough Derg from above or from the hill" },
    ],
    background: [
      "West Lake opened in 2019, just outside Killaloe. It runs every summer for families, groups and tourists, and brings people into the town.",
    ],
    beforeHeading: "One short summer to make it work.",
    didHeading: "So we joined it all up.",
    jobs: [
      { title: "Planned the season", text: "From the first weeks to one last push at the end." },
      { title: "Took photos and video", text: "Out at the park, for the posts and the ads." },
      { title: "Ran the ads", text: "On Facebook, Instagram and Google." },
      { title: "Organised radio and newspapers", text: "Part of the same plan as everything online." },
      { title: "Watched the weather", text: "When it changed, or the results did, so did the plan." },
    ],
    before:
      "A short summer season that depends on the weather. The marketing wasn’t joined up, and it couldn’t change quickly when the forecast did.",
    work: [
      "Planned the posts and ads for the whole season",
      "Took photos and video at the park",
      "Ran ads on Facebook, Instagram and Google",
      "Organised the radio and newspaper ads",
      "Changed the plan around the weather and the results",
    ],
    note: "The weather and the time of year played a part too.",
    results: [
      "47% more sales than the season before",
      "A better return on Facebook, Instagram and Google ads",
      "A clear plan ready for the next season",
    ],
    quote: { text: "Working with Finn this year made a huge difference to the season.", person: "Wayne Slattery", role: "Owner" },
    quoteMore: "It was a hands on approach and what we have learned for next season will be invaluable.",
  },
  {
    slug: "basecamp",
    town: { ga: "Seanghualainn", en: "Shanagolden" },
    client: "Basecamp Adventure Park",
    headline: "50% more bookings for Basecamp, in six weeks.",
    about: "Outdoor paintball park, Shanagolden, Co. Limerick",
    logo: basecamp,
    place: { lat: 52.567, lng: -9.1 },
    tag: { label: "Basecamp", text: "50% more bookings", side: "below" },
    result: { figure: "50%", label: "Increase in bookings over six weeks" },
    figures: [
      { figure: "50%", label: "more bookings in six weeks" },
      { figure: "€12", label: "in sales for every €1 spent on ads" },
    ],
    summary: "A clear plan for social media and ads, plus training so the team could run it themselves.",
    cover: { alt: "", shot: "Paintball game in full swing at Basecamp, wide, people running" },
    gallery: [
      { alt: "", shot: "A group arriving or gearing up at Basecamp" },
      { alt: "", shot: "Close-up of paint on a mask or jacket at Basecamp" },
    ],
    background: [
      "Basecamp is an outdoor paintball park in Shanagolden, Co. Limerick, open all year for families, schools and groups. It has been running for more than 20 years.",
    ],
    before: "Social media had no plan behind it, and money was going on ads without a clear goal.",
    // Basecamp's website was built by someone else. Never list web work here.
    work: [
      "Sorted out their Google listing",
      "Planned what to post, and when",
      "Took photos and video at the park",
      "Set up ads on Facebook and Instagram",
      "Trained the team to run it all themselves",
    ],
    note: "Basecamp’s website was built by someone else. Our part was the marketing and the training.",
    results: [
      "50% more bookings than the six weeks before",
      "€12 in sales for every €1 spent on ads",
      "More followers and wider reach on social media",
      "A plan the team can reuse every season",
    ],
    quote: {
      text: "The training meant even more, our team can continue to develop it in-house long-term",
      person: "Eoin Tucker",
      role: "Operations Manager",
    },
  },
  {
    slug: "daffys-bar",
    town: { ga: "Cromadh", en: "Croom" },
    client: "Daffy’s Bar",
    headline: "300+ new followers for Daffy’s Bar, on every platform.",
    about: "Local bar, Croom, Co. Limerick",
    logo: daffys,
    place: { lat: 52.518, lng: -8.717 },
    tag: { label: "Daffy’s Bar", text: "300+ new followers", side: "right" },
    result: { figure: "300+", label: "New followers on every platform" },
    figures: [
      { figure: "300+", label: "new followers on every platform" },
      { figure: "€0", label: "spent on ads" },
    ],
    summary: "We sorted out old accounts, started TikTok and showed the staff how to keep it going.",
    cover: { alt: "", shot: "A busy night at Daffy’s, taken from behind the bar" },
    gallery: [
      { alt: "", shot: "The new beer garden at Daffy’s in daylight" },
      { alt: "", shot: "Michael Daffy at the bar, looking at the camera" },
    ],
    background: [
      "Daffy’s is a local bar in Croom, Co. Limerick. Under new ownership, it was refurbishing the interior and adding a beer garden.",
    ],
    before:
      "New owners, a new look inside and a new beer garden. But nobody was looking after the old social media pages, and they didn’t match.",
    work: [
      "Got the old Facebook and Instagram pages back, and joined them up",
      "Set up TikTok",
      "Planned posts around the local community",
      "Trained the staff one to one",
    ],
    results: [
      "All the main accounts recovered and tidied up",
      "Facebook, Instagram and TikTok active",
      "300+ new followers on each platform in six weeks, with no ad spend",
      "Staff now run the accounts themselves",
    ],
    quote: { text: "The plan and training helped us take over with confidence when it all finished", person: "Michael Daffy", role: "Owner" },
  },
  {
    slug: "essential-bathrooms",
    town: { ga: "Béal Átha Síomoin", en: "Ballysimon" },
    client: "Essential Bathrooms & Tiles",
    headline: "Essential Bathrooms, posting again.",
    shortName: "Essential Bathrooms",
    about: "Bathroom and tile showroom, Ballysimon, Limerick",
    logo: essential,
    place: { lat: 52.646, lng: -8.565 },
    tag: { label: "Essential", text: "Posting again", side: "right" },
    // "8 weeks" stays on Home and Marketing until Finn gives a real result. Then change both.
    result: { figure: "8 weeks", label: "To get social media and Google going again" },
    figures: finn.essentialResult,
    summary: "A fresh start on Facebook, Instagram, TikTok and Google, led by video.",
    cover: { alt: "", shot: "The nicest bathroom display in the showroom, straight on" },
    gallery: [
      { alt: "", shot: "Tile samples in a customer’s hands at the showroom" },
      { alt: "", shot: "The showroom from outside, with the sign visible" },
    ],
    background: ["Essential Bathrooms & Tiles is a showroom in Ballysimon, Limerick."],
    before:
      "Their social media had gone quiet, the Google listing needed work, and nothing online led people to the showroom.",
    work: [
      "Got Facebook, Instagram, TikTok and Google going again",
      "Switched to short videos that show off the showroom",
      "Wrote a plan for each month",
      "Kept them posting the whole way through",
    ],
    results: [],
  },
];
