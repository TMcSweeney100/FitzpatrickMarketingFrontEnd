import type { Pending } from "./types";

/**
 * Every answer we're waiting on from Finn, in one place.
 * Add `answer: "…"` to an item and its amber box becomes normal text wherever it's used.
 * `npm run check:launch` fails while any item has no answer.
 */
export const finn = {
  timescale: { ask: "How long from the first call to being online." },
  websitePrice: { ask: "The price, and if there’s anything to pay each month or year." },
  ownership: { ask: "Who owns the website and its web address, and what happens if you leave." },
  marketingPrice: { ask: "The price of each service, and whether the money spent on ads is on top." },
  oneService: { ask: "Whether you can take one service on its own, or they come as a package." },
  tiedIn: { ask: "The shortest time you can sign up for, and how you stop." },
  training: { ask: "What the training covers, where it happens and how long it takes." },
  essentialResult: { ask: "A real result for Essential Bathrooms, to replace “8 weeks”." },
  background: { ask: "A few lines about him: where he’s from, what he did before this, and what made him start. In his own words, if he can." },
  ringHours: { ask: "The days and hours people can ring." },
  replyTime: { ask: "How soon he gets back to people." },
  enquiryKeep: { ask: "How long we keep enquiry emails." },
} satisfies Record<string, Pending>;
