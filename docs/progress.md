# Progress

What is built and working.

## Productized offer site

- `/` renders **The Product Build** for founders: product-box and phone hero, capability tiles, four-step build, proof cards with real app screenshots, founder Q&A, and contact CTA.
- Home copy is founder-facing and flexible: no stack names, CI tools, language tags, or API vocabulary, and no fixed four-part package. Tiles describe what the product may need, with mobile framed as optional. Technical detail lives on `/product-engineer`.
- Top regions carry no real app screenshots: the hero phone, tile phone, and Product Engineer spec strip use inline SVG mock UI inside device/panel mockups. Proof and case-study sections keep real app screenshots and live links. `slate/1.jpg` is unused.
- Device mockups are concentric: hero phone outer 28px, padding 9px, border 1px, frame 18px (mobile 20 / 6 / 1 / 13); tile phone 14 / 5 / 1 / 8. Hover lifts the whole device, not its screen.
- `/product-engineer` renders **The Product Engineer** for companies: hire spec card, ownership outcomes, proof with screenshots and compact thumbnails, stack compatibility, brief flow, and contact CTA.
- Each page's footer links to the other offer; same-page section anchors scroll natively.
- Unknown routes render a dark 404 page with a link home.
- Home title, meta description, Open Graph/Twitter metadata, JSON-LD, favicon, sitemap, and `public/og.png` reflect the Full-Stack Product Engineer positioning.
- Header uses the self-hosted `gentpan/liquidglass` `<lg-panel>` component with a CSS fallback; Chromium renders SVG displacement refraction, Safari/Firefox fall back to frosted blur.
- Mobile bento: tiles and steps use two-column grids, stats form one row, proof cards stay horizontal. Home is about 6,500px at 390px; Product Engineer about 5,600px.
- Self-hosted Gabarito, Instrument Sans, and DM Mono via Fontsource.

## Verification

- `npm run lint` passes.
- `npm run test` passes: 4 files, 15 tests covering entry routes, router and hash behavior, DOM helpers, and smoke.
- `npm run build` passes.
- Browser-checked at 1440, 768, and 390 on both offer pages: no horizontal overflow, no broken images, no console errors, all images have dimensions and alt text, no duplicate IDs or missing hash targets.
- Hero and section-below regions contain zero real `<img>` screenshots; proof sections carry four screenshots on home and seven on Product Engineer.
- Liquid Glass verified in Chromium at 1440: `lg-panel` upgrades and `.lg-surface__glass` receives a `backdrop-filter: url(#...)`. Safari and Firefox use the library's documented frosted-blur fallback.
