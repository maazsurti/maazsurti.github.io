import { currentYear } from '../dom'
import css from './firstRelease.css?inline'

export const FIRST_RELEASE_TITLE = 'The First Release — Maaz Surti'

const body = `
<a class="skip" href="#inside">Skip to contents</a>

<header class="nav">
  <a class="wordmark" href="#top" aria-label="The First Release by Maaz Surti — back to top">
    <span class="mark" aria-hidden="true">FR</span>
    <span class="wm-text"><span class="wm-name">The First Release</span><span class="wm-by">By Maaz Surti</span></span>
  </a>
  <nav class="nav-links" aria-label="Page sections">
    <a href="#inside">Inside</a>
    <a href="#how">How it ships</a>
    <a href="#receipts">Receipts</a>
  </nav>
  <a class="nav-cta" href="mailto:hello@maazsurti.com?subject=The%20First%20Release%20%E2%80%94%20founder%20build">Start a build</a>
</header>

<main id="top">

  <section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="status rise rise-1"><span class="dot" aria-hidden="true"></span>For founders building a new product</p>
        <h1 id="hero-title" class="rise rise-2">One developer for the website, app, admin panel, and backend<span class="accent-dot">.</span></h1>
        <p class="lede rise rise-3">I'm Maaz Surti, a full-stack product engineer. I build first releases for founders and take them live.</p>
        <div class="hero-ctas rise rise-4">
          <a class="btn btn--primary" href="mailto:hello@maazsurti.com?subject=The%20First%20Release%20%E2%80%94%20founder%20build">Start your build</a>
          <a class="btn btn--ghost" href="#inside">Open the box <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6"/></svg></a>
        </div>
        <p class="hero-proof rise rise-4">
          <span><b>15+</b> production apps</span>
          <span><b>8+</b> App Store releases</span>
          <span>Contract builds · Remote or hybrid</span>
        </p>
      </div>

      <div class="stage rise rise-3" aria-label="The First Release product package with a website, mobile app, admin panel, and backend arranged around the box">
        <div class="stage-frame" aria-hidden="true"></div>

        <div class="panel panel-web" aria-hidden="true">
          <span class="panel-tag">Website</span>
          <div class="web-bar"><span class="web-dot dot-a"></span><span class="web-dot dot-b"></span><span class="web-dot dot-c"></span><span class="web-url">your-product.com</span></div>
          <div class="web-body">
            <div class="web-h"></div>
            <div class="web-h web-h2"></div>
            <div class="web-line"></div>
            <div class="web-line web-line-s"></div>
            <div class="web-btn"></div>
          </div>
        </div>

        <div class="panel panel-back" aria-hidden="true">
          <span class="panel-tag tag-accent">Backend</span>
          <div class="back-in">
            <div class="code-line"><i class="c-accent" style="width:34%"></i><i style="width:48%"></i></div>
            <div class="code-line"><i style="width:22%"></i><i class="c-accent" style="width:38%"></i><i class="c-soft" style="width:26%"></i></div>
            <div class="code-line"><i style="width:55%"></i><i class="c-accent" style="width:28%"></i></div>
            <div class="back-status"><span class="back-dot"></span>API online · Connected</div>
          </div>
        </div>

        <div class="box" aria-hidden="true">
          <div class="box-tape"></div>
          <div class="box-band">Website · App · Admin · Backend</div>
          <div class="box-face">
            <p class="box-kicker">A product build for founders</p>
            <p class="box-title">The First<br>Release</p>
            <p class="box-by"><span class="by-name">By Maaz Surti</span><span class="by-role">Full-stack product engineer</span></p>
            <div class="box-pills">
              <span class="pill pill-accent">15+ Production Apps</span>
              <span class="pill">8+ App Store Releases</span>
            </div>
            <div class="box-barcode">
              <div class="bars">
                <span style="flex:0 0 4px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 2.5px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 5px"></span><span style="flex:0 0 2px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 3.5px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 2.5px"></span><span style="flex:0 0 5px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 2px"></span><span style="flex:0 0 3px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 4px"></span><span style="flex:0 0 2px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 3px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 2.5px"></span><span style="flex:0 0 5px"></span><span style="flex:0 0 1.5px"></span><span style="flex:0 0 2px"></span>
              </div>
              <p class="barcode-label">Ships to the App Store</p>
            </div>
          </div>
        </div>

        <div class="phone">
          <div class="frame">
            <img src="/screenshots/slate/1.jpg" alt="Slate mobile app quick-record screen listing grocery products with prices and stock status" width="320" height="696" fetchpriority="high">
          </div>
        </div>
        <span class="panel-tag phone-tag" aria-hidden="true">Mobile app</span>

        <div class="panel panel-admin" aria-hidden="true">
          <span class="panel-tag">Admin panel</span>
          <div class="adm-head"><span>Orders</span><span class="adm-live">Live</span></div>
          <div class="adm-row"><span class="adm-bar" style="width:44%"></span><span class="adm-bar adm-bar-soft" style="width:24%"></span><span class="adm-status ok"></span></div>
          <div class="adm-row"><span class="adm-bar" style="width:30%"></span><span class="adm-bar adm-bar-soft" style="width:36%"></span><span class="adm-status warn"></span></div>
          <div class="adm-row"><span class="adm-bar" style="width:52%"></span><span class="adm-bar adm-bar-soft" style="width:18%"></span><span class="adm-status ok"></span></div>
        </div>

        <div class="stamp" aria-hidden="true">
          <span class="stamp-big">15+</span>
          <span class="stamp-txt">Production<br>apps shipped</span>
          <span class="stamp-div"></span>
          <span class="stamp-big">8+</span>
          <span class="stamp-txt">App Store<br>releases</span>
        </div>
        <p class="stage-chip">Contract builds · Remote or hybrid</p>
      </div>
    </div>
  </section>

  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      <div class="marquee-group">
        <span>Website</span><i></i>
        <span>Mobile app</span><i></i>
        <span>Admin panel</span><i></i>
        <span>Backend</span><i></i>
        <span>Ship to the App Store</span><i></i>
        <span>SwiftUI · UIKit · React Native · Flutter</span><i></i>
        <span>Fastlane + GitHub Actions</span><i></i>
        <span>English + Arabic</span><i></i>
      </div>
      <div class="marquee-group">
        <span>Website</span><i></i>
        <span>Mobile app</span><i></i>
        <span>Admin panel</span><i></i>
        <span>Backend</span><i></i>
        <span>Ship to the App Store</span><i></i>
        <span>SwiftUI · UIKit · React Native · Flutter</span><i></i>
        <span>Fastlane + GitHub Actions</span><i></i>
        <span>English + Arabic</span><i></i>
      </div>
    </div>
  </div>

  <section class="sec" id="inside" aria-labelledby="inside-title">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <p class="eyebrow">Inside the box</p>
          <h2 id="inside-title">What's in the box.</h2>
        </div>
        <p class="sec-note">Five parts, one connected system. <strong>One build engagement covers the whole product</strong> — you approve the scope before work starts.</p>
      </div>

      <div class="inside-grid">
        <article class="tile-in t-website">
          <div class="tile-body">
            <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Website</p>
            <h3>The customer website</h3>
            <p>The public product: the pages and web flows customers touch in a browser, built as part of the same system as the app.</p>
            <p class="tile-spec">Pages · Web flows<br>Customer-facing</p>
          </div>
          <div class="mini-web" aria-hidden="true">
            <div class="web-bar"><span class="web-dot dot-a"></span><span class="web-dot dot-b"></span><span class="web-dot dot-c"></span><span class="web-url">your-product.com</span></div>
            <div class="web-body">
              <div class="web-h"></div>
              <div class="web-h web-h2"></div>
              <div class="web-line"></div>
              <div class="web-line web-line-s"></div>
              <div class="web-btn"></div>
            </div>
          </div>
        </article>

        <article class="tile-in t-app">
          <div class="tile-body">
            <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Mobile app</p>
            <h3>The mobile app</h3>
            <p>A production iOS app in SwiftUI or UIKit, or a cross-platform React Native or Flutter build when the product calls for it.</p>
            <p class="tile-spec">SwiftUI · UIKit<br>React Native · Flutter</p>
          </div>
          <div class="mini-phone" aria-hidden="true">
            <div class="frame"><img src="/screenshots/slate/1.jpg" alt="" width="320" height="696" loading="lazy"></div>
          </div>
        </article>

        <article class="tile-in t-admin">
          <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Admin panel</p>
          <h3>The admin panel</h3>
          <p>The internal workspace your team runs the product from, built around your real operations and day-to-day decisions.</p>
          <div class="tile-vis" aria-hidden="true">
            <div class="adm-row" style="border-top:none;padding:6px 0"><span class="adm-bar" style="width:44%"></span><span class="adm-bar adm-bar-soft" style="width:24%"></span><span class="adm-status ok"></span></div>
            <div class="adm-row" style="padding:10px 0 2px"><span class="adm-bar" style="width:30%"></span><span class="adm-bar adm-bar-soft" style="width:36%"></span><span class="adm-status warn"></span></div>
          </div>
          <p class="tile-spec">Internal workspace<br>Built around your operations</p>
        </article>

        <article class="tile-in t-backend">
          <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Backend</p>
          <h3>The backend</h3>
          <p>APIs, data, and business logic that connect the website, mobile app, and admin panel into one product.</p>
          <div class="tile-vis" aria-hidden="true">
            <div class="code-line" style="margin-top:0"><i class="c-accent" style="width:34%"></i><i style="width:48%"></i></div>
            <div class="code-line"><i style="width:22%"></i><i class="c-accent" style="width:38%"></i><i class="c-soft" style="width:26%"></i></div>
            <div class="back-status" style="margin-top:12px"><span class="back-dot"></span>API online · Connected</div>
          </div>
          <p class="tile-spec">APIs · Data<br>Business logic</p>
        </article>

        <article class="tile-in t-launch">
          <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Launch + handover</p>
          <h3>The launch and handover</h3>
          <p>CI/CD, App Store submission, source code, setup notes, and release docs your team can keep moving with.</p>
          <div class="tile-vis" aria-hidden="true">
            <div class="pipe-row">
              <span class="pipe-chip">CI/CD</span><span class="pipe-arr">→</span><span class="pipe-chip">App Store</span><span class="pipe-arr">→</span><span class="pipe-chip">Handover</span>
            </div>
          </div>
          <p class="tile-spec">CI/CD · App Store submission<br>Code · Setup · Release docs</p>
        </article>
      </div>
    </div>
  </section>

  <section class="manifesto" aria-label="The whole product, one engineer">
    <div class="wrap">
      <p class="eyebrow">The whole product</p>
      <p class="manifesto-text">The <span class="txt-accent">website</span> customers see. The <span class="txt-accent">app</span> they carry. The <span class="txt-accent">admin</span> your team runs on. The <span class="txt-accent">backend</span> that connects them.</p>
      <p class="manifesto-kicker">One engineer builds all of it.</p>
      <p class="manifesto-foot"><span>Website</span><span>Mobile app</span><span>Admin panel</span><span>Backend</span><span>One engineer</span></p>
    </div>
  </section>

  <section class="sec" id="how" aria-labelledby="how-title">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <p class="eyebrow">How it ships</p>
          <h2 id="how-title">The build, in four moves.</h2>
        </div>
        <p class="sec-note">A short manual for the whole product. <strong>Map it, build the system, make release routine,</strong> then the keys change hands.</p>
      </div>

      <div class="steps-grid">
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">01</p>
          <h3><span class="sr-only">Step 1 — </span>Map the whole product</h3>
          <p>Define the first release across website, mobile app, admin panel, and backend, plus the parts that wait for version two.</p>
          <p class="step-spec">Scope locked in writing<br>You approve before work starts</p>
        </article>
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">02</p>
          <h3><span class="sr-only">Step 2 — </span>Build the system</h3>
          <p>Data, APIs, and core product flows go in first. The customer website, mobile app, and admin panel are built on the same foundation.</p>
          <p class="step-spec">Data · APIs · Core flows<br>One foundation</p>
        </article>
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">03</p>
          <h3><span class="sr-only">Step 3 — </span>Make release boring</h3>
          <p>CI/CD, localization, QA handoff, and store readiness turn launch into a repeatable path.</p>
          <p class="step-spec">CI/CD · Localization<br>QA · Store readiness</p>
        </article>
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">04</p>
          <h3><span class="sr-only">Step 4 — </span>Hand over the keys</h3>
          <p>The product goes live, and the code, pipelines, setup notes, and release docs go to you.</p>
          <p class="step-spec">Code · Pipelines<br>Setup notes · Release docs</p>
        </article>
      </div>
    </div>
  </section>

  <section class="sec" id="receipts" aria-labelledby="receipts-title" style="padding-top:0">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <p class="eyebrow">Receipts</p>
          <h2 id="receipts-title">The receipts are live.</h2>
        </div>
        <p class="sec-note"><strong>Real products. Real stores. Real releases.</strong> Four shipped products you can open today, plus the full packing list below.</p>
      </div>

      <div class="receipts-grid">
        <article class="proof-card pc-slate">
          <div class="pc-media pc-media-left">
            <img src="/screenshots/slate/2.jpg" alt="Slate transactions screen showing today's sales item by item" width="320" height="696" loading="lazy">
          </div>
          <span class="tile__arrow" aria-hidden="true">↗</span>
          <div class="pc-body">
            <p class="rc-meta">Accounting · 2026 · Live demo</p>
            <h3>Slate</h3>
            <p class="rc-impact">Designed and built a fast, local-first workflow for recording sales, managing stock, reviewing performance, and tracking customer credit.</p>
            <p class="rc-chips">
              <span class="rc-chip">Flutter</span><span class="rc-chip">Android · iOS · Web</span><span class="rc-chip">EN + GU</span><span class="rc-chip">Local-first database</span><span class="rc-chip">Interactive web demo</span>
            </p>
            <a class="rc-link" href="https://maazsurti.com/slate/" target="_blank" rel="noopener">Open the live demo ↗</a>
          </div>
        </article>

        <article class="proof-card pc-onward">
          <div class="pc-media pc-media-right">
            <img class="img-promo" src="/screenshots/swifthaul/3.jpg" alt="Onward tracking screen showing a live delivery moving on a city map" width="322" height="696" loading="lazy">
          </div>
          <span class="tile__arrow" aria-hidden="true">↗</span>
          <div class="pc-body">
            <p class="rc-meta">Logistics · 2024 · Live on the App Store</p>
            <h3>Onward</h3>
            <p class="rc-impact">Built the customer-facing booking, tracking, wallet, and bilingual service flows for a live logistics marketplace.</p>
            <p class="rc-chips">
              <span class="rc-chip">SwiftUI</span><span class="rc-chip">iOS</span><span class="rc-chip">EN + AR</span>
            </p>
            <a class="rc-link" href="https://apps.apple.com/in/app/lorrynow/id6746252731" target="_blank" rel="noopener">View on the App Store ↗</a>
          </div>
        </article>

        <article class="proof-card pc-bloom">
          <div class="pc-media pc-media-left">
            <img src="/screenshots/loopmarket/3.jpg" alt="Second Bloom search and category filter screen for the marketplace" width="320" height="696" loading="lazy">
          </div>
          <span class="tile__arrow" aria-hidden="true">↗</span>
          <div class="pc-body">
            <p class="rc-meta">Marketplace · 2024 · Live on the App Store</p>
            <h3>Second Bloom</h3>
            <p class="rc-impact">Owned a multi-platform SwiftUI marketplace release across iPhone, macOS, and visionOS with localized buyer and seller flows.</p>
            <p class="rc-chips">
              <span class="rc-chip">SwiftUI</span><span class="rc-chip">iOS · macOS · visionOS</span><span class="rc-chip">EN + AR</span>
            </p>
            <a class="rc-link" href="https://apps.apple.com/in/app/secondhand-souq/id6741193174" target="_blank" rel="noopener">View on the App Store ↗</a>
          </div>
        </article>

        <article class="proof-card pc-plus">
          <div class="pc-media pc-media-right">
            <img src="/screenshots/gatherly/2.jpg" alt="Plus One event detail screen with guest attendance counts and a contact list" width="322" height="696" loading="lazy">
          </div>
          <span class="tile__arrow" aria-hidden="true">↗</span>
          <div class="pc-body">
            <p class="rc-meta">Events · 2025 · Live on the App Store</p>
            <h3>Plus One</h3>
            <p class="rc-impact">Delivered guest, RSVP, and attendance workflows that help event teams coordinate invites without spreadsheet-heavy operations.</p>
            <p class="rc-chips">
              <span class="rc-chip">SwiftUI</span><span class="rc-chip">iOS</span><span class="rc-chip">EN + AR</span>
            </p>
            <a class="rc-link" href="https://apps.apple.com/in/app/vite-kuwait/id6755060002" target="_blank" rel="noopener">View on the App Store ↗</a>
          </div>
        </article>

        <div class="ship-row">
          <div class="stats">
            <div class="stat"><b>15<span class="plus">+</span></b><p>Production apps shipped<span>Mobile builds shipped to production</span></p></div>
            <div class="stat"><b>8<span class="plus">+</span></b><p>App Store releases<span>Submitted, reviewed, and released</span></p></div>
            <div class="stat"><b>5</b><p>Years building mobile<span>Professional mobile experience</span></p></div>
          </div>
          <div>
            <p class="also-head">Also shipped</p>
            <div class="also-list">
              <div class="also-row">
                <span class="also-name">Form</span>
                <span class="also-meta">Health &amp; Fitness · SwiftUI · iOS · EN + AR · 2024</span>
              </div>
              <div class="also-row">
                <span class="also-name">Milo &amp; Co.</span>
                <span class="also-meta">Pet Services · SwiftUI · iOS · EN + AR · 2023</span>
              </div>
              <div class="also-row">
                <span class="also-name">The Oasis</span>
                <span class="also-meta">Health &amp; Fitness · SwiftUI · UIKit · iOS · EN · 2022</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec" id="faq" aria-labelledby="faq-title" style="padding-top:0">
    <div class="wrap">
      <div class="sec-head" style="margin-bottom:36px">
        <div>
          <p class="eyebrow">Founders ask</p>
          <h2 id="faq-title">Questions, answered straight.</h2>
        </div>
      </div>

      <div class="faq-grid">
        <div class="qa">
          <h3>What will it cost?</h3>
          <p>Every build is scoped in writing after a short fit call. You approve the scope before work starts.</p>
        </div>
        <div class="qa">
          <h3>Do you build the backend too?</h3>
          <p>Yes. The engagement covers the backend and APIs, the customer website, the mobile app, and the admin panel. One engineer owns the whole build.</p>
        </div>
        <div class="qa">
          <h3>What do you need from me?</h3>
          <p>A clear product goal, a short brief on how your business runs, and a quick route to the people who make decisions.</p>
        </div>
        <div class="qa">
          <h3>What happens after launch?</h3>
          <p>You get the code, pipelines, setup notes, and release docs. Maaz can stay close for the next release if the product needs it.</p>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="final-title" style="padding-bottom:8px">
    <div class="wrap">
      <div class="final-tile">
        <p class="eyebrow">Ready when you are</p>
        <h2 id="final-title">Let's ship the whole thing<span class="accent-dot">.</span></h2>
        <p>Tell me what you're building. One short call, a written scope, and the whole product gets moving.</p>
        <div class="final-ctas">
          <a class="btn btn--primary" href="mailto:hello@maazsurti.com?subject=The%20First%20Release%20%E2%80%94%20founder%20build">Start your build</a>
          <a class="final-email" href="mailto:hello@maazsurti.com">hello@maazsurti.com</a>
        </div>
      </div>
    </div>
  </section>

</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <a class="wordmark" href="#top" aria-label="The First Release by Maaz Surti — back to top">
        <span class="mark" aria-hidden="true">FR</span>
        <span class="wm-text"><span class="wm-name">The First Release</span><span class="wm-by">By Maaz Surti</span></span>
      </a>
      <p class="footer-line">The First Release by Maaz Surti · Full-Stack Product Engineer · Contract builds · Remote or hybrid</p>
      <nav class="footer-links" aria-label="Footer links">
        <a href="#inside">Inside</a>
        <a href="#how">How it ships</a>
        <a href="#receipts">Receipts</a>
        <a href="https://github.com/maazsurti" target="_blank" rel="noopener">GitHub</a>
        <a href="https://linkedin.com/in/maazsurti" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://maazsurti.com/resume.pdf" target="_blank" rel="noopener">Resume</a>
        <a href="/product-engineer">Hiring a product engineer? Meet The Product Engineer →</a>
      </nav>
    </div>
    <div class="footer-bottom">
      <span>© <span>${currentYear()}</span> Maaz Surti — Kuwait City / Remote</span>
      <a href="mailto:hello@maazsurti.com">hello@maazsurti.com</a>
    </div>
  </div>
</footer>
`

export function renderFirstRelease(): string {
  return `<style>${css}</style>${body}`
}
