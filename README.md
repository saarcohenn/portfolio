# saar.

Live at **[saarcohen.dev](https://saarcohen.dev)**.

My portfolio, rebuilt in 2026: a single page with the work I'm doing now and calm, purposeful motion.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/
```

## Edit content

Everything the page says is in [`src/content.ts`](src/content.ts): projects, about, experience and the tool list.

## How it moves

One curve (`cubic-bezier(0.22, 1, 0.36, 1)`) and a few durations, in [`src/motion.ts`](src/motion.ts).

- Hero lines rise from behind a mask on load.
- Sections fade up once as they enter.
- Project art drifts with a light parallax; a spotlight follows the pointer inside each cover.
- Each cover shows the idea: Osh.it smooths bi-monthly bills, Havana's modules update, CoTrainer and TripPlanner show real screens. Loops run only while on screen.
- The About lead lights up word by word; the experience rail draws as you read.
- The beat counter in the hero keeps a salsa count, on 1.
- `prefers-reduced-motion` turns transforms and loops off.

## Deploy

It's a static Vite build (`dist/`), so it runs on any static host.

- **Cloudflare Pages** (saarcohen.dev): connect this repo with build command `npm run build` and output folder `dist`. Every push to `master` deploys, and pull requests get preview URLs.
- **GitHub Pages** (`/portfolio/` sub-path): `npm run deploy:gh-pages`.

Stack: Vite, React 19, TypeScript, [Motion](https://motion.dev).
