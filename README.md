# Maaz Surti — Portfolio

Productized offer site for Maaz Surti, a full-stack product engineer who builds and launches complete products for founders and companies.

- `/` — **The Product Build**, a product build for founders.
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
```

## Layout

- `src/main.ts` — imports fonts and base CSS, starts the router, renders each route, resets scroll, loads the Liquid Glass header module, starts analytics.
- `src/router.ts` — history-API router for `/`, `/product-engineer`, and not-found.
- `src/pages/` — page modules and their CSS: `productBuild.*`, `productEngineer.*`, `notFound.ts`.
- `src/dom.ts` — `mountHtml` and `currentYear`.
- `src/index.css` — base dark document styles.
- `public/` — static assets, app screenshots for proof sections, resume, SEO files, the GitHub Pages SPA fallback, and self-hosted `liquidglass/` (`gentpan/liquidglass`, MIT).
- `tests/` — Vitest + jsdom tests.

Deployment runs through `.github/workflows/deploy.yaml` to GitHub Pages; `public/404.html` stashes deep-link paths in `sessionStorage` and `index.html` restores them before the app boots.
