# Maaz Surti — Portfolio

Productized offer site for Maaz Surti, a full-stack product engineer who builds and launches complete products for founders and companies.

- `/` — **Launchsmith**, a product build for founders.
- `/product-engineer` — **The Product Engineer**, a senior hire for companies. Linked from the home footer and back to the home page from its footer.

## Stack

Vanilla TypeScript + jQuery, Vite, Vitest + jsdom. Page styles are plain CSS bundled inline by Vite. No UI framework, no CSS framework.

## Commands

```sh
npm run dev        # Vite dev server
npm run build      # tsc -b typecheck + production build
npm run lint       # Biome
npm run test       # Vitest suite (jsdom)
npm run preview    # preview the production build
npm run worker:deploy # deploy the brief-form Worker
npm run worker:tail   # stream Worker logs
```

## Brief form

Every offer CTA opens the same accessible on-site form (`src/briefForm.ts` / `.css`). It asks for a name, a valid email, an optional phone and company, offer-specific toggle choices, and the requirements. The form POSTs JSON to a Cloudflare Worker; there is no `mailto:` navigation and no inquiry store.

The Worker source lives in `worker/`. It validates the payload, drops honeypot hits, throttles repeats, and emails the complete brief to `hello@maazsurti.com` with Reply-To set to the submitter. The SMTP password is a Wrangler secret (`SMTP_PASS`), never a repository or client value. `VITE_BRIEF_ENDPOINT` overrides the checked-in production endpoint for local builds.

## Layout

- `src/main.ts` — imports fonts and base CSS, starts the router, renders each route, resets scroll, loads the Liquid Glass header module, starts analytics.
- `src/router.ts` — history-API router for `/`, `/product-engineer`, and not-found.
- `src/pages/` — page modules and their CSS: `productBuild.*`, `productEngineer.*`, `notFound.ts`.
- `src/dom.ts` — `mountHtml` and `currentYear`.
- `src/index.css` — base dark document styles.
- `src/briefForm.ts` / `.css` — shared brief dialog, validation, submission, and focus management.
- `worker/index.ts` / `worker/wrangler.jsonc` — Cloudflare Worker that validates and emails briefs.
- `public/` — static assets, app screenshots for proof sections, resume, SEO files, the GitHub Pages SPA fallback, and self-hosted `liquidglass/` (`gentpan/liquidglass`, MIT).
- `tests/` — Vitest + jsdom tests.

Deployment runs through `.github/workflows/deploy.yaml` to GitHub Pages; `public/404.html` stashes deep-link paths in `sessionStorage` and `index.html` restores them before the app boots.
