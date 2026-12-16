# Progress

What is built and working.

## Productized offer site

- `/` renders **The Product Build** for founders: product-box hero, capability tiles, four-step build, proof cards, founder Q&A, and contact CTA.
- Home copy is founder-facing and flexible: no stack names, CI tools, language tags, or API vocabulary, and no fixed four-part package. Tiles describe what the product may need, with mobile framed as optional. Technical detail lives on `/product-engineer`.
- `/product-engineer` renders **The Product Engineer** for companies: hire spec card, ownership outcomes, proof, stack compatibility, brief flow, and contact CTA.
- Each page's footer links to the other offer; same-page section anchors scroll natively.
- Unknown routes render a dark 404 page with a link home.
- Home title, meta description, Open Graph/Twitter metadata, JSON-LD, favicon, sitemap, and `public/og.png` reflect the Full-Stack Product Engineer positioning.
- Header uses the self-hosted `gentpan/liquidglass` `<lg-panel>` component with a CSS fallback; Chromium renders SVG displacement refraction, Safari/Firefox fall back to frosted blur.
- No screenshots are rendered on either page for now. Hero art is the product box alone; the literal website/backend/admin mock-ups and device frames were removed. Proof cards are typographic and link to live stores or the demo. `public/screenshots` remains in place for later.
- Mobile bento: hero and header clear each other, tiles and steps use two-column grids, stats form one row, proof cards stay compact. Home is about 6,500px at 390px; Product Engineer about 5,300px.
- Self-hosted Gabarito, Instrument Sans, and DM Mono via Fontsource.

## Verification

- `npm run lint` passes.
- `npm run test` passes: 4 files, 15 tests covering entry routes, router and hash behavior, DOM helpers, and smoke.
- `npm run build` passes.
- Browser-checked at 1440, 768, and 390 on both offer pages: no horizontal overflow, no broken images, no console errors, no duplicate IDs or missing hash targets.
- Liquid Glass verified in Chromium at 1440: `lg-panel` upgrades and `.lg-surface__glass` receives a `backdrop-filter: url(#...)`. Safari and Firefox use the library's documented frosted-blur fallback.
