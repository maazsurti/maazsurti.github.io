# Architecture

How the site is built — rendering, routing, styling, and tests.

## Rendering

The app is plain TypeScript plus jQuery. There is no component framework and no CSS framework.

- `src/pages/firstRelease.ts`, `src/pages/productEngineer.ts`, and `src/pages/notFound.ts` each export a `render*(): string` that returns complete markup for a route.
- The two offer pages import their CSS with Vite's `?inline` suffix and return `<style>${css}</style>` followed by a static HTML template. The style element is mounted with the page and removed on the next route render, so page CSS is active only while that page is on screen.
- `src/main.ts` maps each route to a title and render function, calls `mountHtml('#root', html)`, then `resetScroll()`.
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
- The reserve page footer contains the link back to `/`: "Building a product? Meet The First Release →".
- Both are standard same-origin anchors, so the router handles them; they are also deep-linkable through the 404 fallback.

## Styling

- Each offer page carries its own stylesheet beside its module. Shared identity tokens live in both page stylesheets: canvas `#0B0C0E`, elevated surfaces `#121418`/`#15181C`, bone text `#F3EFE6`, muted `#A3A296`, accent `#D6FF4B`, plus semantic tokens for lines and panels.
- Typography is Gabarito (display), Instrument Sans (body), and DM Mono (metadata), loaded from Fontsource.
- Motion is CSS only: short load entrances, hover lift/zoom, press states, and an optional slow ticker. Every page stylesheet includes a `prefers-reduced-motion: reduce` guard.
- Images are real app screenshots from `public/screenshots`. Decorative UI in the product-box illustration (website, admin panel, backend rows) is CSS-drawn.

## Testing

Vitest + jsdom:

- `tests/entry.test.ts` boots `src/main.ts` and drives both offer routes plus a missing route, checking titles, headings, and inter-offer links.
- `tests/router.test.ts` covers route matching, navigation, popstate, link interception, and same-page hash anchors.
- `tests/dom.test.ts` covers `mountHtml` and `currentYear`.
- `tests/smoke.test.ts` verifies the root shell mounts.
- `tests/setup.ts` stubs scrolling and a fresh `#root` for each test.

Layout and responsive checks (1440, 768, 390) are browser-verified; jsdom does not compute layout.
