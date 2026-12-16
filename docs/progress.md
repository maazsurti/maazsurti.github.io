# Progress

What is built and working.

## Productized offer site

- `/` renders **The First Release** for founders: product-box hero, package contents across website/mobile app/admin panel/backend/launch, four-step build, live receipts, founder Q&A, and contact CTA.
- `/product-engineer` renders **The Product Engineer** for companies: hire spec card, ownership outcomes, production receipts, whole-stack compatibility, brief flow, and contact CTA.
- Each page's footer links to the other offer; same-page section anchors scroll natively.
- Unknown routes render a dark 404 page with a link home.
- Home page title, meta description, Open Graph/Twitter metadata, JSON-LD, favicon, sitemap, and `public/og.png` reflect the Full-Stack Product Engineer positioning.
- Self-hosted Gabarito, Instrument Sans, and DM Mono via Fontsource.
- The site runs on Vite with vanilla TypeScript + jQuery, page-owned CSS, and self-hosted Fontsource webfonts.

## Verification

- `npm run lint` passes.
- `npm run test` passes — 4 files, 15 tests: entry routes, router/hash behavior, DOM helpers, and smoke.
- `npm run build` passes.
- Browser-checked at 1440, 768, and 390 on both offer pages: no horizontal overflow, no broken images, no console errors. Footer navigation between offers, section anchors, and the not-found page were exercised. Desktop, tablet, and phone captures were reviewed.
