import { currentYear } from '../dom'
import css from './productBuild.css?inline'

export const PRODUCT_BUILD_TITLE = 'The Product Build — Maaz Surti'

const body = `
<a class="skip" href="#inside">Skip to contents</a>

<header class="nav-shell">
  <lg-panel class="nav" radius="32" refraction="20" bezel="0.7" curvature="3" chroma="0.08" blur="1" specular="0.6" specular-width="1.6" light-angle="-90">
    <a class="wordmark" href="#top" aria-label="The Product Build by Maaz Surti — back to top">
      <span class="mark" aria-hidden="true">PB</span>
      <span class="wm-text"><span class="wm-name">The Product Build</span><span class="wm-by">by Maaz Surti</span></span>
    </a>
    <nav class="nav-links" aria-label="Page sections">
      <a href="#inside">Inside</a>
      <a href="#how">How it ships</a>
      <a href="#receipts">Proof</a>
    </nav>
    <a class="nav-cta" href="mailto:hello@maazsurti.com?subject=The%20Product%20Build%20%E2%80%94%20founder%20build">Start a build</a>
  </lg-panel>
</header>

<main id="top">

  <section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="status rise rise-1"><span class="dot" aria-hidden="true"></span>For founders with a product to get live</p>
        <h1 id="hero-title" class="rise rise-2">You’ve got a product to launch. I’ll build it<span class="accent-dot">.</span></h1>
        <p class="lede rise rise-3">I’m Maaz Surti, a full-stack product engineer. I build the product a founder needs to launch, then get it live.</p>
        <div class="hero-ctas rise rise-4">
          <a class="btn btn--primary" href="mailto:hello@maazsurti.com?subject=The%20Product%20Build%20%E2%80%94%20founder%20build">Start a build</a>
          <a class="btn btn--ghost" href="#inside">Open the box <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6"/></svg></a>
        </div>
        <p class="hero-proof rise rise-4">
          <span><b>15+</b> production apps</span>
          <span><b>8+</b> App Store releases</span>
          <span>Contract builds · Remote or hybrid</span>
        </p>
      </div>

      <div class="stage rise rise-3" aria-label="The Product Build package with a real shipped app on a phone">
        <div class="stage-frame" aria-hidden="true"></div>

        <div class="box" aria-hidden="true">
          <div class="box-tape"></div>
          <div class="box-band">The whole product, one build</div>
          <div class="box-face">
            <p class="box-kicker">A complete product, built by one engineer</p>
            <p class="box-title">The Product<br>Build</p>
            <p class="box-by"><span class="by-name">By Maaz Surti</span><span class="by-role">Full-stack product engineer</span></p>
            <div class="box-pills">
              <span class="pill pill-accent">15+ Production Apps</span>
              <span class="pill">8+ App Store Releases</span>
            </div>
          </div>
        </div>

        <div class="phone">
          <div class="frame">
            <svg class="mock-ui" viewBox="0 0 322 696" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Generic mobile product interface mockup">
              <rect width="322" height="696" fill="#F1EEE6"/>
              <rect x="22" y="30" width="38" height="8" rx="4" fill="#111308"/>
              <rect x="244" y="30" width="54" height="8" rx="4" fill="#B8B2A5"/>
              <rect x="22" y="68" width="132" height="18" rx="6" fill="#111308"/>
              <rect x="22" y="96" width="74" height="8" rx="4" fill="#B8B2A5"/>
              <rect x="22" y="128" width="278" height="124" rx="22" fill="#111308"/>
              <rect x="44" y="150" width="72" height="9" rx="4.5" fill="#D6FF4B"/>
              <rect x="44" y="176" width="130" height="18" rx="6" fill="#F1EEE6"/>
              <rect x="44" y="206" width="92" height="8" rx="4" fill="#777368"/>
              <circle cx="260" cy="188" r="23" fill="#1E2024"/>
              <path d="M252 188h16m-8-8v16" stroke="#D6FF4B" stroke-width="3" stroke-linecap="round"/>
              <rect x="22" y="274" width="134" height="110" rx="18" fill="#E4DFD2"/>
              <rect x="166" y="274" width="134" height="110" rx="18" fill="#E4DFD2"/>
              <rect x="38" y="292" width="38" height="38" rx="11" fill="#D6FF4B"/>
              <rect x="38" y="344" width="76" height="10" rx="5" fill="#111308"/>
              <rect x="38" y="362" width="50" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="182" y="292" width="38" height="38" rx="11" fill="#111308"/>
              <rect x="182" y="344" width="76" height="10" rx="5" fill="#111308"/>
              <rect x="182" y="362" width="50" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="22" y="406" width="278" height="62" rx="16" fill="#FAF8F2" stroke="#DCD6C9"/>
              <circle cx="48" cy="437" r="13" fill="#D6FF4B"/>
              <rect x="72" y="426" width="92" height="9" rx="4.5" fill="#111308"/>
              <rect x="72" y="442" width="58" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="248" y="430" width="30" height="14" rx="7" fill="#E4DFD2"/>
              <rect x="22" y="478" width="278" height="62" rx="16" fill="#FAF8F2" stroke="#DCD6C9"/>
              <circle cx="48" cy="509" r="13" fill="#111308"/>
              <rect x="72" y="498" width="112" height="9" rx="4.5" fill="#111308"/>
              <rect x="72" y="514" width="70" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="248" y="502" width="30" height="14" rx="7" fill="#E4DFD2"/>
              <rect x="22" y="612" width="278" height="62" rx="24" fill="#111308"/>
              <circle cx="58" cy="643" r="7" fill="#D6FF4B"/>
              <circle cx="126" cy="643" r="7" fill="#55574F"/>
              <circle cx="194" cy="643" r="7" fill="#55574F"/>
              <circle cx="262" cy="643" r="7" fill="#55574F"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      <div class="marquee-group">
        <span>One engineer, start to launch</span><i></i>
        <span>Your product, live</span><i></i>
        <span>Built around your business</span><i></i>
        <span>Customers get what they came for</span><i></i>
        <span>Your team gets tools that fit</span><i></i>
        <span>A first version that feels finished</span><i></i>
        <span>No handoff chain</span><i></i>
        <span>Scope agreed up front</span><i></i>
      </div>
      <div class="marquee-group">
        <span>One engineer, start to launch</span><i></i>
        <span>Your product, live</span><i></i>
        <span>Built around your business</span><i></i>
        <span>Customers get what they came for</span><i></i>
        <span>Your team gets tools that fit</span><i></i>
        <span>A first version that feels finished</span><i></i>
        <span>No handoff chain</span><i></i>
        <span>Scope agreed up front</span><i></i>
      </div>
    </div>
  </div>

  <section class="sec" id="inside" aria-labelledby="inside-title">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <p class="eyebrow">What you get</p>
          <h2 id="inside-title">What it actually takes to go live.</h2>
        </div>
        <p class="sec-note">Not a fixed package. <strong>I scope what your product needs, you approve the plan, then I build against it.</strong></p>
      </div>

      <div class="inside-grid">
        <article class="tile-in t-website">
          <div class="tile-body">
            <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Customer experience</p>
            <h3>The product customers meet</h3>
            <p>Web, mobile, or both: the experience shaped around how your customers actually buy, book, or work with you.</p>
            <p class="tile-spec">Web · Mobile · Both<br>Shaped around your customers</p>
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
            <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Mobile, if it fits</p>
            <h3>A real app when mobile matters</h3>
            <p>When an app makes the product better, I build a proper iPhone app, not a shrunk-down website. When it doesn’t, we leave it out.</p>
            <p class="tile-spec">Optional, not assumed<br>Built for real use</p>
          </div>
          <div class="mini-phone" aria-hidden="true">
            <div class="frame"><svg class="mock-ui" viewBox="0 0 322 696" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Generic mobile product interface mockup">
              <rect width="322" height="696" fill="#F1EEE6"/>
              <rect x="22" y="30" width="38" height="8" rx="4" fill="#111308"/>
              <rect x="244" y="30" width="54" height="8" rx="4" fill="#B8B2A5"/>
              <rect x="22" y="68" width="132" height="18" rx="6" fill="#111308"/>
              <rect x="22" y="96" width="74" height="8" rx="4" fill="#B8B2A5"/>
              <rect x="22" y="128" width="278" height="124" rx="22" fill="#111308"/>
              <rect x="44" y="150" width="72" height="9" rx="4.5" fill="#D6FF4B"/>
              <rect x="44" y="176" width="130" height="18" rx="6" fill="#F1EEE6"/>
              <rect x="44" y="206" width="92" height="8" rx="4" fill="#777368"/>
              <circle cx="260" cy="188" r="23" fill="#1E2024"/>
              <path d="M252 188h16m-8-8v16" stroke="#D6FF4B" stroke-width="3" stroke-linecap="round"/>
              <rect x="22" y="274" width="134" height="110" rx="18" fill="#E4DFD2"/>
              <rect x="166" y="274" width="134" height="110" rx="18" fill="#E4DFD2"/>
              <rect x="38" y="292" width="38" height="38" rx="11" fill="#D6FF4B"/>
              <rect x="38" y="344" width="76" height="10" rx="5" fill="#111308"/>
              <rect x="38" y="362" width="50" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="182" y="292" width="38" height="38" rx="11" fill="#111308"/>
              <rect x="182" y="344" width="76" height="10" rx="5" fill="#111308"/>
              <rect x="182" y="362" width="50" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="22" y="406" width="278" height="62" rx="16" fill="#FAF8F2" stroke="#DCD6C9"/>
              <circle cx="48" cy="437" r="13" fill="#D6FF4B"/>
              <rect x="72" y="426" width="92" height="9" rx="4.5" fill="#111308"/>
              <rect x="72" y="442" width="58" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="248" y="430" width="30" height="14" rx="7" fill="#E4DFD2"/>
              <rect x="22" y="478" width="278" height="62" rx="16" fill="#FAF8F2" stroke="#DCD6C9"/>
              <circle cx="48" cy="509" r="13" fill="#111308"/>
              <rect x="72" y="498" width="112" height="9" rx="4.5" fill="#111308"/>
              <rect x="72" y="514" width="70" height="7" rx="3.5" fill="#8E887B"/>
              <rect x="248" y="502" width="30" height="14" rx="7" fill="#E4DFD2"/>
              <rect x="22" y="612" width="278" height="62" rx="24" fill="#111308"/>
              <circle cx="58" cy="643" r="7" fill="#D6FF4B"/>
              <circle cx="126" cy="643" r="7" fill="#55574F"/>
              <circle cx="194" cy="643" r="7" fill="#55574F"/>
              <circle cx="262" cy="643" r="7" fill="#55574F"/>
            </svg></div>
          </div>
        </article>

        <article class="tile-in t-admin">
          <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Team tools</p>
          <h3>Tools your team runs on</h3>
          <p>Dashboards, workflows, and internal tools shaped around how your business actually operates, not a generic template.</p>
          <div class="tile-vis" aria-hidden="true">
            <div class="adm-row" style="border-top:none;padding:6px 0"><span class="adm-bar" style="width:44%"></span><span class="adm-bar adm-bar-soft" style="width:24%"></span><span class="adm-status ok"></span></div>
            <div class="adm-row" style="padding:10px 0 2px"><span class="adm-bar" style="width:30%"></span><span class="adm-bar adm-bar-soft" style="width:36%"></span><span class="adm-status warn"></span></div>
          </div>
          <p class="tile-spec">Internal tools<br>Shaped around your operations</p>
        </article>

        <article class="tile-in t-backend">
          <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Behind the scenes</p>
          <h3>The system behind it</h3>
          <p>The part customers never see, built so every order, customer, payment, and edit shows up in the right place across every part of the product.</p>
          <div class="tile-vis" aria-hidden="true">
            <div class="code-line" style="margin-top:0"><i class="c-accent" style="width:34%"></i><i style="width:48%"></i></div>
            <div class="code-line"><i style="width:22%"></i><i class="c-accent" style="width:38%"></i><i class="c-soft" style="width:26%"></i></div>
            <div class="back-status" style="margin-top:12px"><span class="back-dot"></span>Everything in sync</div>
          </div>
          <p class="tile-spec">One source of truth<br>Everything stays in sync</p>
        </article>

        <article class="tile-in t-launch">
          <p class="tile-tag"><span class="sq" aria-hidden="true"></span>Launch + handover</p>
          <h3>A launch you can run with</h3>
          <p>We test it, ship it, and hand over the keys: the product, the accounts, and plain-English notes your team can actually use.</p>
          <div class="tile-vis" aria-hidden="true">
            <div class="pipe-row">
              <span class="pipe-chip">Ready</span><span class="pipe-arr">→</span><span class="pipe-chip">Live</span><span class="pipe-arr">→</span><span class="pipe-chip">Yours</span>
            </div>
          </div>
          <p class="tile-spec">Tested · Live<br>Yours to run and grow</p>
        </article>
      </div>
    </div>
  </section>

  <section class="manifesto" aria-label="How the product fits together">
    <div class="wrap">
      <p class="eyebrow">How it fits together</p>
      <p class="manifesto-text">What <span class="txt-accent">customers use</span>. What your <span class="txt-accent">team runs</span>. What sits <span class="txt-accent">behind both</span>. They should feel like one product, not separate pieces.</p>
      <p class="manifesto-kicker">That’s why I build the whole thing, not a chain of handoffs.</p>
      <p class="manifesto-foot"><span>Shared foundation</span><span>One release path</span><span>One accountable engineer</span></p>
    </div>
  </section>

  <section class="sec" id="how" aria-labelledby="how-title">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <p class="eyebrow">How the build runs</p>
          <h2 id="how-title">Four stages. No black box.</h2>
        </div>
        <p class="sec-note">You always know what is being built now and what comes next. <strong>Scope is agreed before any code is written.</strong></p>
      </div>

      <div class="steps-grid">
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">01</p>
          <h3><span class="sr-only">Step 1 — </span>Set the first version</h3>
          <p>We choose the smallest release that delivers the real product, write down what waits for v2, and agree how we’ll know it works.</p>
          <p class="step-spec">Written scope<br>Approved before the build</p>
        </article>
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">02</p>
          <h3><span class="sr-only">Step 2 — </span>Build the core first</h3>
          <p>We map the accounts, data, and central flow customers use, then build every screen around it so nothing contradicts anything else.</p>
          <p class="step-spec">Core flows first<br>Everything built around them</p>
        </article>
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">03</p>
          <h3><span class="sr-only">Step 3 — </span>Make launch routine</h3>
          <p>We test the real paths, get the wording right for your customers, and prepare everything the launch needs before launch week.</p>
          <p class="step-spec">Tested end to end<br>Ready for launch</p>
        </article>
        <article class="step-tile">
          <p class="step-n" aria-hidden="true">04</p>
          <h3><span class="sr-only">Step 4 — </span>Hand over the keys</h3>
          <p>The product goes live, and you get the keys: the code, the accounts, and plain-English notes your team can actually run with.</p>
          <p class="step-spec">Clean handover<br>Yours to run and grow</p>
        </article>
      </div>
    </div>
  </section>

  <section class="sec" id="receipts" aria-labelledby="receipts-title" style="padding-top:0">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <p class="eyebrow">Already shipped</p>
          <h2 id="receipts-title">Four products, live and open to inspection.</h2>
        </div>
        <p class="sec-note"><strong>No mockups, no concepts.</strong> Finished products you can open now, plus the rest of the release list.</p>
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
            <p class="rc-impact">Designed and built a fast bookkeeping app for busy shop counters: quick sales, stock, daily performance, and customer credit, working even when the internet drops.</p>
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
            <p class="rc-impact">Built a live logistics product for Kuwait: customers compare lorries, book a move, track it, and pay from a wallet without calling an office.</p>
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
            <p class="rc-impact">Built a secondhand marketplace that runs on iPhone, Mac, and Vision Pro, with clear browsing, listing, and search for buyers and sellers.</p>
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
            <p class="rc-impact">Built the invitation and guest-list tool event teams use to send invites, collect RSVPs, and check people in without chasing spreadsheets.</p>
                         <a class="rc-link" href="https://apps.apple.com/in/app/vite-kuwait/id6755060002" target="_blank" rel="noopener">View on the App Store ↗</a>
          </div>
        </article>

        <div class="ship-row">
          <div class="stats">
            <div class="stat"><b>15<span class="plus">+</span></b><p>Production apps<span>Shipped for real customers</span></p></div>
            <div class="stat"><b>8<span class="plus">+</span></b><p>App Store releases<span>Live in the store today</span></p></div>
            <div class="stat"><b>5</b><p>Years in mobile<span>Professional mobile experience</span></p></div>
          </div>
          <div>
            <p class="also-head">Also shipped</p>
            <div class="also-list">
              <div class="also-row">
                <span class="also-name">Form</span>
                <span class="also-meta">Health &amp; Fitness · iPhone · 2024</span>
              </div>
              <div class="also-row">
                <span class="also-name">Milo &amp; Co.</span>
                <span class="also-meta">Pet Services · iPhone · 2023</span>
              </div>
              <div class="also-row">
                <span class="also-name">The Oasis</span>
                <span class="also-meta">Health &amp; Fitness · iPhone · 2022</span>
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
          <p class="eyebrow">Before you ask</p>
          <h2 id="faq-title">The questions founders ask first.</h2>
        </div>
      </div>

      <div class="faq-grid">
        <div class="qa">
          <h3>What will a build cost?</h3>
          <p>Every build gets a written scope and fee after a short fit call. You approve both before work starts.</p>
        </div>
        <div class="qa">
          <h3>Do you build more than the app?</h3>
          <p>Yes. I can build the customer-facing product, the internal tools behind it, and the foundation that connects them. The mix follows what your product actually needs.</p>
        </div>
        <div class="qa">
          <h3>What do you need from me?</h3>
          <p>A clear product goal, a short brief on how the business runs, and a quick route to the people who sign off decisions.</p>
        </div>
        <div class="qa">
          <h3>What happens after launch?</h3>
          <p>You keep the product: the source, the accounts, and plain-English notes for running and changing it. I can stay on for the next version, or hand over cleanly to your team.</p>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="final-title" style="padding-bottom:8px">
    <div class="wrap">
      <div class="final-tile">
        <p class="eyebrow">Start here</p>
        <h2 id="final-title">Tell me what you want to launch<span class="accent-dot">.</span></h2>
        <p>One short call to check the fit. If it makes sense, you get a written scope and we start on the first piece of the build.</p>
        <div class="final-ctas">
          <a class="btn btn--primary" href="mailto:hello@maazsurti.com?subject=The%20Product%20Build%20%E2%80%94%20founder%20build">Start a build</a>
          <a class="final-email" href="mailto:hello@maazsurti.com">hello@maazsurti.com</a>
        </div>
      </div>
    </div>
  </section>

</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <a class="wordmark" href="#top" aria-label="The Product Build by Maaz Surti — back to top">
        <span class="mark" aria-hidden="true">PB</span>
        <span class="wm-text"><span class="wm-name">The Product Build</span><span class="wm-by">by Maaz Surti</span></span>
      </a>
      <p class="footer-line">The Product Build by Maaz Surti · Full-Stack Product Engineer · Contract builds, remote or hybrid</p>
      <nav class="footer-links" aria-label="Footer links">
        <a href="#inside">Inside</a>
        <a href="#how">How it ships</a>
        <a href="#receipts">Proof</a>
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

export function renderProductBuild(): string {
  return `<style>${css}</style>${body}`
}
