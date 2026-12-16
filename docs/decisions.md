# Decisions

Why the current site is built the way it is.

## Productized offer site, not a resume

**Decision:** The site sells two productized offers. The home page (`/`) is **Launchsmith**, a whole-product build for founders. The reserve offer (`/product-engineer`) is **The Product Engineer**, a full-stack hire for companies, linked only from the footer.

**Why:** Founders and hiring teams buy different things. Leading with one buyer keeps the promise concrete; the footer keeps the second lane available without diluting the hero.

**Consequences / constraints:** Do not split the home hero between buyers. Add or change buyer-facing copy only on the page that owns that buyer.

## Whole-product Product Engineer positioning

**Decision:** The role is **Full-Stack Product Engineer**. Maaz can own any layer a product needs: the customer-facing experience, the internal tools a team runs on, the foundation behind them, and launch.

**Why:** The work spans the whole product. Positioning around ownership of the full build differentiates the offer from a mobile-only or front-end-only developer.

**Consequences / constraints:** Scope is set per product, never sold as a fixed four-part package. Mobile is optional; web, internal tools, and backend are choices, not a template. Technical stack names belong on `/product-engineer`.

## On Device visual system

**Decision:** Graphite canvas, warm bone text, one chartreuse action accent, rounded bento tiles, and a CSS-built product box plus phone mockups as the hero object. Real app screenshots appear only in proof and case-study sections. Gabarito for display, Instrument Sans for body, DM Mono for metadata.

**Why:** It makes the work look like a product a buyer can purchase and keeps the shipped apps central.

**Consequences / constraints:** Use chartreuse sparingly for primary actions and status; no second brand accent, gradients, glow blobs, or stock imagery. The Liquid Glass header is the single sanctioned glass surface. Include a reduced-motion guard for new motion.

## Static pages in TypeScript templates with page-scoped CSS

**Decision:** Each route is a `render*(): string` module with static markup. Page CSS lives beside it and is imported inline with `?inline`, then mounted inside the page's `<style>` element.

**Why:** The pages need bespoke visual systems and have no shared interactive state. Keeping each page's CSS with the page prevents cross-page selector collisions without adding a CSS framework or runtime.

**Consequences / constraints:** A page's CSS is global while mounted. Keep selectors inside the page's own design, and do not depend on another page's styles. Remounting replaces both style and markup.

## Hash anchors stay native

**Decision:** The router skips same-page hash links; the browser scrolls them. Cross-route navigation re-renders and resets scroll, using the hash target when one exists.

**Why:** The pages rely on in-page navigation; intercepting `#section` links would remount the page and lose the native scroll.

## Real proof only

**Decision:** Stats and app facts are real: 15+ production apps, 8+ App Store releases, 5 years of mobile experience, and the named live apps.

**Why:** Credibility depends on claims that hold up in a hiring or client conversation.

**Consequences / constraints:** Do not add invented clients, quotes, ratings, prices, timelines, or guarantees.

## Liquid Glass header

**Decision:** Both offer pages wrap their primary header in `<lg-panel class="nav">` from the self-hosted `gentpan/liquidglass` library. Assets live in `public/liquidglass/` under its MIT license and load at runtime; the header renders with a CSS fallback until the module upgrades.

**Why:** The brief asked for a faithful Liquid Glass header. The library implements real SVG displacement refraction rather than a plain blur, works without a build step or framework, and leaves the underlying links and buttons in the real DOM.

**Consequences / constraints:** Chromium renders true refraction through `backdrop-filter`; Safari and Firefox fall back to the library's frosted blur over arbitrary page content. Keep the `:not(:defined)` fallback and `.lg-panel__body` layout. Do not add a second glass surface.

## Founder copy avoids implementation detail

**Decision:** Home-page copy talks about outcomes, scope, cost, handover, and proof. Stack names, CI tooling, language tags, and API vocabulary are reserved for the technical reserve page.

**Why:** Founders buy a finished product; they do not evaluate SwiftUI, Fastlane, or GitHub Actions. Those details reassure hiring teams on `/product-engineer`.

**Consequences / constraints:** When editing the home page, do not let implementation words back into the ticker, tiles, steps, proof metadata, stats, or FAQ.

## Compact bento on phones

**Decision:** At phone width, the bento system stays dense instead of stacking every tile: inside tiles and steps become two-column grids, stats become a three-column row, proof cards stay horizontal image-and-copy cards, and the header wraps to two rows with a short CTA label.

**Why:** The first mobile pass stacked full-width visuals and cards into a page over 12,000px tall. Two-column bento groups and compact proof cards keep the product-showroom character while cutting the page roughly in half.

**Consequences / constraints:** Check both pages at 390px after layout edits; maintain 44px touch targets and zero horizontal overflow.

## Screenshot boundaries and device mockups

**Decision:** The header, hero, and the section directly below the hero carry no real app screenshots. Device mockups and SVG mock UI carry those regions; real app screenshots are reserved for proof and case-study sections.

**Why:** The top of the page sells Launchsmith as a flexible product engagement, not a mobile-only gallery. Real screenshots remain as evidence where proof belongs.

**Consequences / constraints:** Keep the phone and tile mockups built from CSS and inline SVG. Do not reintroduce `<img>` app screenshots in the top regions. Keep mockup corner radii concentric (outer radius − padding − 1px border) and animate the whole device, never just its screen. `slate/1.jpg` is not used anywhere.

## Brief delivery by email only

**Decision:** The on-site brief form sends every submission as an email to `hello@maazsurti.com` through one Cloudflare Worker. No database, KV, D1, admin panel, or inquiry store exists.

**Why:** The brief should land in the inbox Maaz already reads. A second system to host, secure, and check adds no value to a short contact flow.

**Consequences / constraints:** The Worker holds only the SMTP password as a Wrangler secret and returns only success/error JSON. Contact details, offer, toggles, and requirements all appear in the email body, with Reply-To set to the submitter. CORS stays limited to the site and localhost. Client configuration uses a checked-in endpoint default plus `VITE_BRIEF_ENDPOINT` override.
