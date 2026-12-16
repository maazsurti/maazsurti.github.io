# Context

Glossary for the portfolio site.

## Launchsmith
The productized build offer on the home page (`/`), sold to founders. One full-stack product engineer scopes and builds the product’s first version, choosing the layers the product actually needs: a customer-facing experience, internal tools, the foundation behind them, and launch. Product name appears as `Launchsmith`.

## The Product Engineer
The reserve offer on `/product-engineer`, sold to companies. A productized senior hire — Full-Stack Product Engineer — who owns the whole product from roadmap to launch.

## Full-Stack Product Engineer
Maaz’s role and title. Can own the product across whatever layers it needs: customer-facing experience, internal tools, the foundation behind them, and launch.

## Surfaces
The layers a product may need: what customers use, the tools the team runs on, and the systems behind them. Not every product needs every layer; scope decides.

## Buyer
Who an offer is written for. Founders own the home page; companies own the reserve page.

## Route
A recognised URL: `home` (`/`), `productEngineer` (`/product-engineer`), or `notFound`. Resolved by `matchRoute` in `src/router.ts`.

## Reserve offer
The footer-linked path to `/product-engineer`, kept available without competing with the home hero.

## Proof
The real shipped work cited on both pages: named apps, 15+ production apps, 8+ App Store releases, and 5 years of mobile experience.

## Liquid Glass
The header surface on both pages. Provided by `gentpan/liquidglass` as `<lg-panel class="nav">`; it refracts content behind it in Chromium and falls back to a frosted blur in Safari and Firefox.

## Brief form
The single on-site contact dialog opened by every offer CTA. It captures a replyable contact (name, valid email, optional phone and company), offer-specific toggles, and the requirements. Submission goes to the Cloudflare Worker; there is no email-app redirect.

## Brief Worker
The deployed Cloudflare Worker that validates a brief and emails the full submission to Maaz with Reply-To set to the submitter. It stores no inquiries.
