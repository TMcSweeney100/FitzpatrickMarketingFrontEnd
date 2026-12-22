# Fitzpatrick Marketing website

The website for Fitzpatrick Marketing, Limerick. Next.js (App Router), React, TypeScript and Tailwind CSS. Every page is built ahead of time, except the enquiry form's `POST /api/enquiry`, which emails the message through Resend and checks Cloudflare Turnstile.

## Run it

Use Node 24 (see `.nvm`/`.nvmrc`).

```bash
npm install
cp .env.example .env.local   # then fill in the keys
npm run dev                  # http://localhost:3000
```

## Check it

```bash
npm run typecheck
npm run lint
npm test                     # unit tests
npm run build
npm run test:e2e             # browser tests, on a phone and a desktop
npm run check:launch         # run after build. Fails while any photo or answer from Finn is missing
```

## Change the words

Wording lives in `src/content/`, one file per page (`home.ts`, `get-online.ts`, `marketing.ts`, `our-work.ts`, `about.ts`, `contact.ts`, `privacy.ts`). Each client's story is in `work.ts`: add an item there and it gets its own map pin, story on Our Work and page at `/work/<slug>`.

## Fill in Finn's answers

Open `src/content/finn.ts`. Each item has an `ask`. Add an `answer` and the dashed "Waiting on Finn" box turns into normal text:

```ts
background: { ask: "…", answer: "Finn grew up in…" },
```

## Add a photo

Put the file in `src/images/` and add it to the client in `src/content/work.ts`. The drawing and the "Photo needed" box go away on their own:

```ts
import westLakeCover from "@/images/west-lake-cover.jpg";
cover: { src: westLakeCover, alt: "Kids jumping off the inflatables at West Lake", shot: "…" },
```

Always write `alt` for a photo that shows something. The list of photos Finn needs to take is in `docs/shot-list.md`.

## Before it goes live

`npm run check:launch` must pass. It fails while any "Photo needed" or "Waiting on Finn" box is left on a page.
