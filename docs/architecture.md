# Architecture

How the site is built — rendering, routing, styling, and tests.

## Rendering

The app is plain TypeScript plus jQuery. There is no component framework and no CSS framework.

- `src/pages/productBuild.ts`, `src/pages/productEngineer.ts`, and `src/pages/notFound.ts` each export a `render*(): string` that returns complete markup for a route.
- The two offer pages import their CSS with Vite's `?inline` suffix and return `<style>${css}</style>` followed by a static HTML template. The style element is mounted with the page and removed on the next route render, so page CSS is active only while that page is on screen.
- `src/main.ts` maps each route to a title and render function, calls `mountHtml('#root', html)`, then `resetScroll()`.
- The header on each offer page is a `<lg-panel class="nav" ...>` inside `header.nav-shell`. The Liquid Glass module moves the header children into `.lg-panel__body`; the page CSS supplies fallback styling for `lg-panel.nav:not(:defined)` and a flex layout for both states.
- `loadLiquidGlass()` in `src/main.ts` imports `/liquidglass/components.js` only when `ResizeObserver` exists. jsdom tests skip it.
- `src/dom.ts` wraps jQuery for `mountHtml` and exposes `currentYear`.
- Fonts are imported in `src/main.ts` from Fontsource packages; `src/index.css` supplies the dark base document styles.
- Page copy and proof content live in their page modules. The current proof facts are fixed: 15+ production apps, 8+ App Store releases, 5 years of mobile experience, and the named live apps with their store or demo links.

## Routing

`src/router.ts` is a history-API router.

- `matchRoute(pathname)` returns `{ name: 'home' }` for `/`, `{ name: 'productEngineer' }` for `/product-engineer`, and `{ name: 'notFound' }` otherwise. Trailing slashes are normalised.
- `navigate(path, replace)` updates history and notifies the registered listener.
- `startRouter(onRoute)` emits the initial route, intercepts plain same-origin `a[href]` clicks (skipping `target`, `download`, modifier keys, and external origins), handles `popstate`, and returns a teardown.
- Same-page hash links (`#inside`, `#receipts`, ...) are not intercepted; the browser updates the hash and scrolls to the section without a re-render.
- `resetScroll()` in `src/main.ts` jumps back to the top with `behavior: 'instant'`. If the URL has a hash with a matching element, it scrolls that element into view instead.

## Links between offers

- The home page footer contains the only link to `/product-engineer`: "Hiring a product engineer? Meet The Product Engineer →".
- The reserve page footer contains the link back to `/`: "Building a product? Meet Launchsmith →".
- Both are standard same-origin anchors, so the router handles them; they are also deep-linkable through the 404 fallback.

## Brief form and Worker

- Every offer CTA is a same-page anchor with `data-brief`. `initBriefForm()` mounts one dialog outside `#root`; clicking a CTA opens it with copy and toggle labels for that offer, and Escape, backdrop, or the close button returns focus to the CTA.
- The dialog owns its CSS in `src/briefForm.css`, imported once by `src/main.ts`. Fields cover name, email, optional phone and company, offer-specific toggles with a default "Not sure yet", and requirements. Validation is inline and accessible; a duplicate submit is blocked while a POST is in flight.
- The client posts JSON to the endpoint in `VITE_BRIEF_ENDPOINT`, defaulting to `https://portfolio-brief-form.node-api.workers.dev/api/brief`.
- `worker/index.ts` is a single POST endpoint. It restricts CORS to the production origin, www, and localhost origins, validates field types, lengths, size, offer, and email syntax, drops honeypot hits, and applies an in-process per-IP throttle.
- Delivery is one branded HTML email with a plain-text alternative to `hello@maazsurti.com` and Reply-To set to the submitter. Both parts escape user input; the HTML uses inline styles and table layout for email-client compatibility. The Worker opens a TLS SMTP socket to Zoho and authenticates with the Wrangler secret `SMTP_PASS`. No database, KV, D1, inbox, or admin panel stores inquiries; the response is success or error JSON only.
- Deploy with `npm run worker:deploy`; `npm run worker:tail` streams diagnostics. The GitHub Pages site remains a static build.

## Styling

- Each offer page carries its own stylesheet beside its module. Shared identity tokens live in both page stylesheets: canvas `#0B0C0E`, elevated surfaces `#121418`/`#15181C`, bone text `#F3EFE6`, muted `#A3A296`, accent `#D6FF4B`, plus semantic tokens for lines and panels.
- Typography is Gabarito (display), Instrument Sans (body), and DM Mono (metadata), loaded from Fontsource.
- The header is a **Liquid Glass** surface using the self-hosted `gentpan/liquidglass` module (`public/liquidglass/components.js` and `liquid-glass.js`, MIT). The module is loaded at runtime from `src/main.ts`; until it upgrades, the fallback CSS renders a frosted pill. Chromium gets real SVG displacement refraction through `backdrop-filter`; Safari and Firefox use the library's frosted-blur fallback over arbitrary DOM.
- Home-page copy stays founder-facing: stack names, CI tools, language tags, and API vocabulary belong on `/product-engineer`.
- Motion is CSS only: short load entrances, hover lift/zoom, press states, and a slow ticker on the home hero. Every page stylesheet includes a `prefers-reduced-motion: reduce` guard.
- Mobile layout keeps the bento rhythm: inside tiles and build steps switch to compact two-column grids, stats become three columns, and proof cards stay horizontal image-and-copy cards. The fixed header wraps to two rows, and both pages add hero top padding to clear it.
- Real app screenshots render only in the proof/case-study sections and their compact thumbnail rows. The header, hero, and section below the hero use device mockups with inline SVG mock UI instead: hero phone and tile phone use one shared 322:696 SVG, and the Product Engineer spec strip uses two generic SVG shots. `public/screenshots` feeds the lower proof sections.
- Device mock corners are concentric: outer radius minus padding minus the 1px border equals the frame radius. The hero phone is 28/9/18px (20/6/13 on phones), the tile phone is 14/5/8px. Hover lifts the whole device rather than scaling the screen.

## Testing

Vitest + jsdom:

- `tests/entry.test.ts` boots `src/main.ts` and drives both offer routes plus a missing route, checking titles, headings, and inter-offer links.
- `tests/router.test.ts` covers route matching, navigation, popstate, link interception, and same-page hash anchors.
- `tests/dom.test.ts` covers `mountHtml` and `currentYear`.
- `tests/smoke.test.ts` verifies the root shell mounts.
- `tests/setup.ts` stubs scrolling and a fresh `#root` for each test.

Layout and responsive checks (1440, 768, 390) are browser-verified; jsdom does not compute layout.
