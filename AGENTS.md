# Agent Notes

## Project

This is a vanilla TypeScript + jQuery site built with Vite. Pages are rendered from HTML template strings with page-specific CSS. No UI framework and no CSS framework.

The site is productized, not a resume. `/` is **The Product Engineer**, a full-stack hire offer for companies (the employer-friendly primary page). `/launchsmith` is **Launchsmith**, a whole-product build for founders and the reserve offer. Each page links to the other from its footer.

## Commands

- `npm run dev`: start the local Vite dev server.
- `npm run build`: run TypeScript typechecking (`tsc -b`) and create the production build.
- `npm run lint`: run Biome.
- `npm run test`: run the Vitest suite once.
- `npm run test:watch`: run Vitest in watch mode.
- `npm run preview`: preview the production build locally.

## Structure

- `src/main.ts`: entry point — loads fonts and base CSS, starts the router, renders the matched route, resets scroll, starts analytics.
- `src/router.ts`: history-API routes (`/`, `/launchsmith`, not-found); intercepts same-origin links but leaves same-page hash anchors to the browser.
- `src/pages/productEngineer.ts` / `.css`: **The Product Engineer** home page.
- `src/pages/productBuild.ts` / `.css`: **Launchsmith** reserve page.
- `src/pages/notFound.ts`: not-found page.
- `public/liquidglass/`: self-hosted MIT copies of `gentpan/liquidglass` (`components.js`, `liquid-glass.js`, `LICENSE`) used for the Liquid Glass header.
- `src/dom.ts`: `mountHtml` and `currentYear`.
- `src/briefForm.ts` / `.css`: the shared brief dialog mounted once by `src/main.ts`. Offer CTAs carry `data-brief`; the form posts JSON to the Worker.
- `worker/index.ts` / `worker/wrangler.jsonc`: Cloudflare Worker that validates a brief and emails it. Deploy with `npm run worker:deploy`.
- `src/analytics.ts`: Umami tracker loader, called from `src/main.ts` after the router starts.
- `src/index.css`: base document styles (`#0B0C0E` canvas, `#F3EFE6` text).
- `public/`: static assets, app screenshots used in proof sections, resume, OG image, sitemap, robots, and the SPA fallback.
- `tests/`: Vitest + jsdom tests.

## Conventions

- Each page module exports a `render*(): string` function that returns `<style>${css}</style>` plus its markup. Mount with `mountHtml`; there is no bind step.
- Page CSS lives beside its page module and is imported with `?inline`. It is global while that page is mounted; keep selectors inside the page's own design and do not rely on styles from another page.
- Copy and layout live in the page modules. Keep the proof facts real: 15+ production apps, 8+ App Store releases, and the named live apps. Do not invent clients, quotes, prices, timelines, or guarantees.
- The shared identity is **On Device**: graphite canvas, warm bone type, one chartreuse action accent, Gabarito display, Instrument Sans body, DM Mono metadata. Real app screenshots appear only in proof/case-study sections below the fold.
- The header is a Liquid Glass surface on both pages: `<lg-panel class="nav" ...>` inside `header.nav-shell`. Keep the `:not(:defined)` fallback styles and the `lg-panel__body` flex layout. `src/main.ts` loads `/liquidglass/components.js` at runtime when `ResizeObserver` exists; tests skip that load.
- Every offer CTA opens the on-site brief form. No `mailto:` links or email-app redirects remain; plain email addresses are copyable text.
- The brief form requires name and a valid email, offers optional phone and company, uses offer-specific toggle pills with a preselected “Not sure yet”, and validates inline. The Worker returns only success/error JSON; it stores no inquiries.
- Email delivery uses the Worker SMTP client and the Wrangler secret `SMTP_PASS`. Never commit or print that value. `VITE_BRIEF_ENDPOINT` overrides the checked-in production endpoint.
- Founder-facing copy on `/launchsmith` describes outcomes, not implementation. Do not put stack names, CI tools, language tags, API vocabulary, or release-pipeline jargon in visible Launchsmith copy. Technical detail belongs on `/` (**The Product Engineer**).
- Do not sell the work as a fixed four-part package. Website, mobile app, admin panel, and backend are options scoped to what the product needs; mobile is framed as optional.
- Real app screenshots belong only in the proof/case-study sections. The header, hero, and the section directly below the hero use device mockups with inline SVG mock UI instead. Do not put app screenshots in those top regions.
- Device mock corner radii are concentric: inner frame radius = outer radius − padding − border. Hero phone: outer 28px, padding 9px, frame 18px (mobile: 20 / 6 / 13). Tile phone: 14 / 5 / 8. Hover lifts the whole device; never scale only its screen.
- Keep the mobile bento: inside tiles, build steps, and stats use compact two-column grids at phone width; proof cards stay horizontal image-and-copy cards. Do not collapse the page into a single narrow stack.
- One primary buyer per page. The home page sells The Product Engineer to hiring teams and employers; the footer is the only doorway to Launchsmith. Keep it that way unless positioning changes.
- Every animation must degrade under `prefers-reduced-motion: reduce`. Content is visible at load; entrance animations finish quickly and never gate content.
- The fixed header overlaps page content unless the hero clears it: home hero and Product Engineer `.hero-in` both need top padding for the wrapped mobile header (about 160px at 390px).
- Keep changes scoped. Run `npm run lint`, `npm run test`, and `npm run build` after meaningful changes.

## Analytics

- Umami tracker loads only in production builds with `VITE_UMAMI_WEBSITE_ID` set.
- `VITE_UMAMI_SCRIPT_HOST` is set to `https://umami.maazsurti.com/script.js` (self-hosted); the default without it is Umami Cloud (`https://cloud.umami.is/script.js`).
- Tracking is anonymous and cookieless, so the site needs no consent banner.
- The session-replay/heatmap recorder (`/recorder.js` on the same origin) loads beside the tracker; replay and heatmap collection are enabled in Umami at a 15% sample rate with inputs masked.

## Notes

- Routes are `/` and `/launchsmith`; any other path renders the not-found page. App detail routes are gone; proof cards link to the live App Store listings or demo.
- `public/404.html` is an SPA fallback for GitHub Pages: it stashes the deep-link path in `sessionStorage` and `index.html` restores it via `history.replaceState`.
- Same-page `#` anchors are not intercepted by the router, so native smooth scrolling works. Cross-route links remount the page, then scroll to the top or to the target hash.
- Fonts are self-hosted through Fontsource (`@fontsource/gabarito`, `@fontsource/instrument-sans`, `@fontsource/dm-mono`).
- Liquid Glass: self-hosted from `gentpan/liquidglass` (MIT). It renders real SVG displacement refraction in Chromium; on Safari and Firefox over arbitrary DOM the library falls back to its frosted blur. The header is the only glass surface; the closest fallback is the `lg-panel.nav:not(:defined)` rule in each page stylesheet.
