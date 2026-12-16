# Agent Notes

## Project

This is a vanilla TypeScript + jQuery site built with Vite. Pages are rendered from HTML template strings with page-specific CSS. No UI framework and no CSS framework.

The site is productized, not a resume. `/` is **The First Release**, a whole-product build for founders. `/product-engineer` is **The Product Engineer**, a full-stack hire offer for companies and the reserve offer. Each page links to the other from its footer.

## Commands

- `npm run dev`: start the local Vite dev server.
- `npm run build`: run TypeScript typechecking (`tsc -b`) and create the production build.
- `npm run lint`: run Biome.
- `npm run test`: run the Vitest suite once.
- `npm run test:watch`: run Vitest in watch mode.
- `npm run preview`: preview the production build locally.

## Structure

- `src/main.ts`: entry point — loads fonts and base CSS, starts the router, renders the matched route, resets scroll, starts analytics.
- `src/router.ts`: history-API routes (`/`, `/product-engineer`, not-found); intercepts same-origin links but leaves same-page hash anchors to the browser.
- `src/pages/firstRelease.ts` / `.css`: **The First Release** home page.
- `src/pages/productEngineer.ts` / `.css`: **The Product Engineer** reserve page.
- `src/pages/notFound.ts`: not-found page.
- `src/dom.ts`: `mountHtml` and `currentYear`.
- `src/analytics.ts`: Umami tracker loader, called from `src/main.ts` after the router starts.
- `src/index.css`: base document styles (`#0B0C0E` canvas, `#F3EFE6` text).
- `public/`: static assets, real screenshots, resume, OG image, sitemap, robots, and the SPA fallback.
- `tests/`: Vitest + jsdom tests.

## Conventions

- Each page module exports a `render*(): string` function that returns `<style>${css}</style>` plus its markup. Mount with `mountHtml`; there is no bind step.
- Page CSS lives beside its page module and is imported with `?inline`. It is global while that page is mounted; keep selectors inside the page's own design and do not rely on styles from another page.
- Copy and layout live in the page modules. Keep the proof facts real: 15+ production apps, 8+ App Store releases, and the named live apps. Do not invent clients, quotes, prices, timelines, or guarantees.
- The shared identity is **On Device**: graphite canvas, warm bone type, one chartreuse action accent, Gabarito display, Instrument Sans body, DM Mono metadata. Real screenshots carry their own app colours.
- One primary buyer per page. The home page sells The First Release to founders; the footer is the only doorway to The Product Engineer. Keep it that way unless positioning changes.
- Every animation must degrade under `prefers-reduced-motion: reduce`. Content is visible at load; entrance animations finish quickly and never gate content.
- Keep changes scoped. Run `npm run lint`, `npm run test`, and `npm run build` after meaningful changes.

## Analytics

- Umami tracker loads only in production builds with `VITE_UMAMI_WEBSITE_ID` set.
- `VITE_UMAMI_SCRIPT_HOST` is set to `https://umami.maazsurti.com/script.js` (self-hosted); the default without it is Umami Cloud (`https://cloud.umami.is/script.js`).
- Tracking is anonymous and cookieless, so the site needs no consent banner.
- The session-replay/heatmap recorder (`/recorder.js` on the same origin) loads beside the tracker; replay and heatmap collection are enabled in Umami at a 15% sample rate with inputs masked.

## Notes

- Routes are `/` and `/product-engineer`; any other path renders the not-found page. App detail routes are gone; proof cards link to the live App Store listings or demo.
- `public/404.html` is an SPA fallback for GitHub Pages: it stashes the deep-link path in `sessionStorage` and `index.html` restores it via `history.replaceState`.
- Same-page `#` anchors are not intercepted by the router, so native smooth scrolling works. Cross-route links remount the page, then scroll to the top or to the target hash.
- Fonts are self-hosted through Fontsource (`@fontsource/gabarito`, `@fontsource/instrument-sans`, `@fontsource/dm-mono`).
