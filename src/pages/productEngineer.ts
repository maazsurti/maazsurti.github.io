import css from './productEngineer.css?inline'

export const PRODUCT_ENGINEER_TITLE = 'The Product Engineer — Maaz Surti'

const body = `
<header class="site">
  <div class="wrap hd">
    <a class="wordmark" href="#top">The Product Engineer<small>by Maaz Surti</small></a>
    <nav class="main" aria-label="Primary">
      <a href="#role">The role</a>
      <a href="#receipts">Receipts</a>
      <a href="#stack">Stack</a>
      <a href="#start">Brief</a>
      <a class="btn btn-nav" href="mailto:hello@maazsurti.com?subject=Role%20brief%20%E2%80%94%20full-stack%20product%20engineer">Send a role brief</a>
    </nav>
  </div>
</header>

<main id="top">
  <section class="hero">
    <div class="wrap hero-in">
      <div class="rise">
        <p class="eyebrow"><span class="pill"><span class="dot" aria-hidden="true"></span>Open to product engineering roles</span></p>
        <p class="hero-label">Full-Stack Product Engineer · Web · Mobile · Admin · Backend</p>
        <h1>Your roadmap needs a product engineer<span class="accent-dot">.</span></h1>
        <p class="hero-sub">I'm Maaz Surti. I build the website, the app, the admin panel, and the backend behind them, and I own the path from first build to launch. <strong>15+ production apps. 8+ App Store releases.</strong></p>
        <div class="ctas">
          <a class="btn btn-white btn-arrow" href="mailto:hello@maazsurti.com?subject=Role%20brief%20%E2%80%94%20full-stack%20product%20engineer">Send a role brief</a>
          <a class="btn btn-ghostw" href="#receipts">See the receipts</a>
        </div>
        <p class="hero-meta">SPEC 01 — FULL-STACK PRODUCT ENGINEER · WEB · MOBILE · ADMIN · BACKEND</p>
      </div>

      <aside class="spec rise2" aria-label="Hire specification">
        <div class="spec-head"><b>THE HIRE</b><span>SPEC 01</span></div>
        <dl style="margin:0">
          <div class="spec-row"><dt>ROLE</dt><dd>Full-Stack Product Engineer</dd></div>
          <div class="spec-row"><dt>BUILDS</dt><dd>Website · Mobile app · Admin panel · Backend</dd></div>
          <div class="spec-row"><dt>OWNS</dt><dd>Product architecture → build → launch</dd></div>
          <div class="spec-row"><dt>STACK</dt><dd>Web · iOS · React Native · Flutter · APIs</dd></div>
          <div class="spec-row"><dt>ENGAGEMENT</dt><dd>Full-time or contract</dd></div>
          <div class="spec-row"><dt>LOCATION</dt><dd>Remote or hybrid</dd></div>
          <div class="spec-row"><dt>STATUS</dt><dd><span class="ok">●</span> Open to product engineering roles</dd></div>
        </dl>
        <div class="spec-shots">
          <figure><img src="/screenshots/swifthaul/1.jpg" alt="Onward logistics app booking flow on iPhone"><figcaption>ONWARD — LIVE</figcaption></figure>
          <figure><img src="/screenshots/slate/1.jpg" alt="Slate accounting app interface"><figcaption>SLATE — LIVE DEMO</figcaption></figure>
        </div>
        <div class="spec-foot"><span>15+ PRODUCTION APPS</span><span>8+ APP STORE RELEASES</span></div>
      </aside>
    </div>
  </section>

  <section class="block" id="role">
    <div class="wrap">
      <p class="kicker">The role</p>
      <h2>What you're actually hiring.</h2>
      <p class="lede">One full-stack product engineer who owns the whole path: the website, mobile app, admin panel, backend, and the launch.</p>
      <div class="role-grid">
        <article class="role-a">
          <p class="tag">Ownership</p>
          <h3>One owner, the whole product.</h3>
          <p>Website, mobile app, admin panel, and backend sit with one engineer. The seams between surfaces stay tight, and one person is accountable for the release.</p>
        </article>
        <article class="role-dark">
          <p class="tag">Release system</p>
          <p class="big">Week-scale handoffs<br>→ day-scale shipping.</p>
          <p>I introduced Fastlane and GitHub Actions workflows that moved releases from week-scale handoffs to day-scale shipping. Builds, signing, and submission run as a system.</p>
        </article>
      </div>
      <div class="role-row2">
        <article class="role-sm">
          <p class="tag">Range</p>
          <h3>Mobile depth, full-stack range.</h3>
          <p>15+ production apps and 8+ App Store releases set the bar. The same product standard carries across web flows, admin tools, APIs, and data.</p>
        </article>
        <article class="role-sm">
          <p class="tag">Markets</p>
          <h3>Bilingual by default.</h3>
          <p>English and Arabic product flows built for clients across Kuwait, UAE, Qatar, and the wider GCC, where localization is part of the product.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="block" id="receipts">
    <div class="wrap">
      <p class="kicker">Receipts</p>
      <h2>The receipts are in production.</h2>
      <p class="lede">A career that started in mobile, now shipping across the whole product: real apps, a local-first data layer, a web showcase, and the release systems behind them.</p>

      <div class="stats" aria-label="Production numbers">
        <div class="stat"><b>15+</b><span>Production apps</span></div>
        <div class="stat"><b>8+</b><span>App Store releases</span></div>
        <div class="stat"><b>5 yrs</b><span>Mobile experience</span></div>
      </div>

      <div class="cases">
        <a class="case" href="https://apps.apple.com/in/app/lorrynow/id6746252731" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/swifthaul/2.jpg" alt="Onward logistics booking and tracking screens"></div>
          <div class="case-body"><p class="meta">Logistics · SwiftUI · iOS · EN + AR · 2024</p><h3>Onward</h3><p>Built the customer-facing booking, tracking, wallet, and bilingual service flows for a live logistics marketplace. On-demand logistics booking for time-sensitive moves.</p><span class="case-link">Open in App Store</span></div>
        </a>
        <a class="case" href="https://maazsurti.com/slate/" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/slate/2.jpg" alt="Slate accounting product screens with inventory and reporting"></div>
          <div class="case-body"><p class="meta">Accounting · Flutter · Android · iOS · Web · 2026</p><h3>Slate</h3><p>Built end to end: Flutter app for Android, iOS, and web, a local-first database on drift/SQLite, quick-sale flows, inventory, reporting, customer credit, localization, and an interactive web showcase.</p><span class="case-link">Open live demo</span></div>
        </a>
      </div>
      <div class="cases2">
        <a class="case" href="https://apps.apple.com/in/app/secondhand-souq/id6741193174" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/loopmarket/1.jpg" alt="Second Bloom marketplace screens across phone and desktop"></div>
          <div class="case-body"><p class="meta">Marketplace · SwiftUI · iOS · macOS · visionOS · 2024</p><h3>Second Bloom</h3><p>Owned a multi-platform SwiftUI marketplace release across iPhone, macOS, and visionOS with localized buyer and seller flows.</p><span class="case-link">Open in App Store</span></div>
        </a>
        <a class="case" href="https://apps.apple.com/us/app/reflex-kuwait/id1640988212" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/wellnest/1.jpg" alt="The Oasis member app screens for club services"></div>
          <div class="case-body"><p class="meta">Health &amp; Fitness · SwiftUI · UIKit · iOS · EN · 2022</p><h3>The Oasis</h3><p>Delivered a UIKit-based member app that makes club services easier to discover, navigate, and access on mobile.</p><span class="case-link">Open in App Store</span></div>
        </a>
      </div>

      <div class="more-row">
        <a class="more-item" href="https://apps.apple.com/in/app/vite-kuwait/id6755060002" target="_blank" rel="noopener"><img src="/screenshots/gatherly/1.jpg" alt="Plus One events app screen"><span><b>Plus One</b><span>Events · SwiftUI · 2025</span></span></a>
        <a class="more-item" href="https://apps.apple.com/in/app/fit-habibi/id6736990371" target="_blank" rel="noopener"><img src="/screenshots/motionfit/1.jpg" alt="Form fitness app screen"><span><b>Form</b><span>Health &amp; Fitness · 2024</span></span></a>
        <a class="more-item" href="https://apps.apple.com/us/app/petbook-kuwait/id6476278399" target="_blank" rel="noopener"><img src="/screenshots/pawline/1.jpg" alt="Milo and Co. pet services app screen"><span><b>Milo &amp; Co.</b><span>Pet Services · 2023</span></span></a>
      </div>
    </div>
  </section>

  <section class="block" id="stack">
    <div class="wrap compat">
      <div>
        <p class="kicker">Stack</p>
        <h2>Plug into the whole stack.</h2>
        <p class="lede">Grouped by surface and system — front end, back end, release, and working mode.</p>
        <p class="compat-note">Works inside an existing product team, or as the single engineer who picks up the whole build.</p>
      </div>
      <div class="spec-table" role="table" aria-label="Stack specifications">
        <div class="row"><div class="lab">Front end</div><div class="val">Web and mobile surfaces: SvelteKit, TypeScript, JavaScript, SwiftUI, UIKit, React Native, Flutter</div></div>
        <div class="row"><div class="lab">Back end</div><div class="val">APIs, data, and business logic — REST APIs, API integration</div></div>
        <div class="row"><div class="lab">Surfaces</div><div class="val">Customer website, mobile app, admin panel, backend</div></div>
        <div class="row"><div class="lab">Release</div><div class="val">Fastlane, GitHub Actions, Xcode, Git, automated build pipelines</div></div>
        <div class="row"><div class="lab">Product</div><div class="val">Architecture, debugging, localization, release readiness, QA handoff</div></div>
        <div class="row"><div class="lab">Languages</div><div class="val">English + Arabic product flows</div></div>
        <div class="row"><div class="lab">Work mode</div><div class="val">Full-time, contract, remote, hybrid</div></div>
        <div class="row"><div class="lab">AI workflow</div><div class="val">Agent skills, MCP servers, Claude, Cursor, tool-assisted development loops</div></div>
      
      </div>
    </div>
  </section>

  <section class="block" id="start">
    <div class="wrap">
      <p class="kicker">Start</p>
      <h2>Send the brief.</h2>
      <p class="lede">Three steps from a short brief to a signed-off product engineer.</p>
      <div class="steps">
        <article class="step"><div class="n">1</div><h3>Send a short brief</h3><p>The product, the surfaces you need (website, app, admin, backend), and the ownership you need. A paragraph is enough.</p></article>
        <article class="step"><div class="n">2</div><h3>Intro call</h3><p>Fit, scope, and engagement type — full-time or contract, remote or hybrid.</p></article>
        <article class="step"><div class="n">3</div><h3>Plug in</h3><p>Agree ownership. One engineer picks up the whole build — architecture, implementation, localization, and launch.</p></article>
      </div>
      <p class="cred">CURRENTLY — <strong>Lead Mobile Developer, Raw Code Developers (2020–Now), Kuwait City / Remote</strong></p>
    </div>
  </section>

  <section class="final">
    <div class="wrap final-in">
      <p class="kicker" style="color:#D6FF4B">Next build</p>
      <h2>Need an engineer for the whole product?</h2>
      <p>Send the role brief with the product, the surfaces you need, and the stack. I'll reply with fit and a direct next step.</p>
      <div class="ctas" style="margin-bottom:28px">
        <a class="btn btn-white btn-arrow" href="mailto:hello@maazsurti.com?subject=Role%20brief%20%E2%80%94%20full-stack%20product%20engineer">Send a role brief</a>
        <a class="mail-big" href="mailto:hello@maazsurti.com">hello@maazsurti.com</a>
      </div>
      <footer>
        <p class="f-id">Maaz Surti — Full-Stack Product Engineer · Kuwait City · Remote / Hybrid</p>
        <nav aria-label="Footer">
          <a href="https://github.com/maazsurti" target="_blank" rel="noopener">GitHub</a>
          <a href="https://linkedin.com/in/maazsurti" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://maazsurti.com/resume.pdf" target="_blank" rel="noopener">Resume</a>
          <a href="/">Building a product? Meet The First Release →</a>
        </nav>
      </footer>
    </div>
  </section>
</main>
`

export function renderProductEngineer(): string {
  return `<style>${css}</style>${body}`
}
