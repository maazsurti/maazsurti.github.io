import css from './productEngineer.css?inline'

export const PRODUCT_ENGINEER_TITLE = 'The Product Engineer — Maaz Surti'

const body = `
<header class="nav-shell">
  <lg-panel class="nav" radius="32" refraction="20" bezel="0.7" curvature="3" chroma="0.08" blur="1" specular="0.6" specular-width="1.6" light-angle="-90">
    <a class="wordmark" href="#top" aria-label="The Product Engineer by Maaz Surti — back to top">
      <span class="mark" aria-hidden="true">PE</span>
      <span class="wm-text"><span class="wm-name">The Product Engineer</span><span class="wm-by">by Maaz Surti</span></span>
    </a>
    <nav class="nav-links" aria-label="Primary">
      <a href="#role">The role</a>
      <a href="#receipts">Proof</a>
      <a href="#stack">Stack</a>
      <a href="#start">Brief</a>
    </nav>
    <a class="nav-cta" href="mailto:hello@maazsurti.com?subject=Role%20brief%20%E2%80%94%20full-stack%20product%20engineer" aria-label="Send a role brief"><span class="cta-full">Send a role brief</span><span class="cta-short" aria-hidden="true">Send brief</span></a>
  </lg-panel>
</header>

<main id="top">
  <section class="hero">
    <div class="wrap hero-in">
      <div class="rise">
        <p class="eyebrow"><span class="pill"><span class="dot" aria-hidden="true"></span>Open to product engineering roles</span></p>
        <p class="hero-label">Full-Stack Product Engineer · From scope to launch</p>
        <h1>Your roadmap needs a product engineer<span class="accent-dot">.</span></h1>
        <p class="hero-sub">I’m Maaz Surti, a full-stack product engineer. I take a feature from rough idea through the interface, the systems behind it, and release, then stay for the next one. <strong>15+ production apps. 8+ App Store releases.</strong></p>
        <div class="ctas">
          <a class="btn btn-white btn-arrow" href="mailto:hello@maazsurti.com?subject=Role%20brief%20%E2%80%94%20full-stack%20product%20engineer">Send a role brief</a>
          <a class="btn btn-ghostw" href="#receipts">See the receipts</a>
        </div>
        <p class="hero-meta">Full-time or contract · Remote or hybrid · Kuwait City</p>
      </div>

      <aside class="spec rise2" aria-label="Hire specification">
        <div class="spec-head"><b>THE HIRE</b><span>SPEC 01</span></div>
        <dl style="margin:0">
          <div class="spec-row"><dt>ROLE</dt><dd>Full-Stack Product Engineer</dd></div>
          <div class="spec-row"><dt>BUILDS</dt><dd>End-to-end product delivery</dd></div>
          <div class="spec-row"><dt>OWNS</dt><dd>Product architecture → build → launch</dd></div>
          <div class="spec-row"><dt>STACK</dt><dd>Web · iOS · React Native · Flutter · APIs</dd></div>
          <div class="spec-row"><dt>ENGAGEMENT</dt><dd>Full-time or contract</dd></div>
          <div class="spec-row"><dt>LOCATION</dt><dd>Remote or hybrid</dd></div>
          <div class="spec-row"><dt>STATUS</dt><dd><span class="ok">●</span> Open to product engineering roles</dd></div>
        </dl>
        <div class="spec-shots">
          <figure><svg viewBox="0 0 160 172" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="160" height="172" fill="#F1EEE6"/>
            <rect x="14" y="16" width="42" height="8" rx="4" fill="#111308"/>
            <rect x="14" y="38" width="132" height="58" rx="14" fill="#111308"/>
            <rect x="28" y="52" width="46" height="7" rx="3.5" fill="#D6FF4B"/>
            <rect x="28" y="68" width="80" height="10" rx="4" fill="#F1EEE6"/>
            <rect x="14" y="108" width="62" height="46" rx="12" fill="#E1DCD0"/>
            <rect x="84" y="108" width="62" height="46" rx="12" fill="#E1DCD0"/>
            <rect x="26" y="122" width="24" height="24" rx="8" fill="#D6FF4B"/>
            <rect x="96" y="122" width="24" height="24" rx="8" fill="#111308"/>
          </svg><figcaption>CUSTOMER APP</figcaption></figure>
          <figure><svg viewBox="0 0 160 172" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="160" height="172" fill="#15181C"/>
            <rect x="14" y="16" width="44" height="7" rx="3.5" fill="#F3EFE6"/>
            <rect x="14" y="36" width="132" height="42" rx="12" fill="#1F2328"/>
            <rect x="26" y="48" width="34" height="8" rx="4" fill="#D6FF4B"/>
            <rect x="26" y="62" width="70" height="6" rx="3" fill="#777368"/>
            <rect x="18" y="116" width="18" height="40" rx="5" fill="#3A3E43"/>
            <rect x="46" y="100" width="18" height="56" rx="5" fill="#D6FF4B"/>
            <rect x="74" y="126" width="18" height="30" rx="5" fill="#3A3E43"/>
            <rect x="102" y="92" width="18" height="64" rx="5" fill="#F3EFE6"/>
            <rect x="130" y="108" width="12" height="48" rx="5" fill="#3A3E43"/>
          </svg><figcaption>TEAM TOOLS</figcaption></figure>
        </div>
        <div class="spec-foot"><span>15+ PRODUCTION APPS</span><span>8+ APP STORE RELEASES</span></div>
      </aside>
    </div>
  </section>

  <section class="block" id="role">
    <div class="wrap">
      <p class="kicker">The role</p>
      <h2>A senior engineer for the whole path.</h2>
      <p class="lede">Most product work is split across handoffs. I can take a feature from first sketch to production as one system, and I’m accountable for what reaches the people who use it.</p>
      <div class="role-grid">
        <article class="role-a">
          <p class="tag">Ownership</p>
          <h3>One person with the full picture.</h3>
          <p>Every layer of the product sits with one engineer, from what customers use to the systems behind it. Decisions stay consistent, and there’s one person to ask when something needs to change.</p>
        </article>
        <article class="role-dark">
          <p class="tag">Release system</p>
          <p class="big">Releases measured in days,<br>not weeks.</p>
          <p>At Raw Code Developers I introduced Fastlane and GitHub Actions workflows that took releases from week-scale handoffs to day-scale shipping. Builds, signing, and submission run as routine.</p>
        </article>
      </div>
      <div class="role-row2">
        <article class="role-sm">
          <p class="tag">Range</p>
          <h3>Mobile depth, full-stack range.</h3>
          <p>15+ production apps and 8+ App Store releases set my baseline. I bring the same standard to whatever layer the product needs next.</p>
        </article>
        <article class="role-sm">
          <p class="tag">Markets</p>
          <h3>Bilingual by default.</h3>
          <p>I’ve shipped English and Arabic products for teams across Kuwait, UAE, Qatar, and the wider GCC, where localization is a product requirement, not a finishing touch.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="block" id="receipts">
    <div class="wrap">
      <p class="kicker">Proof</p>
      <h2>Products you can open right now.</h2>
      <p class="lede">The work started on mobile and now covers the whole product: shipped apps, a local-first data layer, a web showcase, and the release systems behind them.</p>

      <div class="stats" aria-label="Production numbers">
        <div class="stat"><b>15+</b><span>Production apps</span></div>
        <div class="stat"><b>8+</b><span>App Store releases</span></div>
        <div class="stat"><b>5 yrs</b><span>Mobile experience</span></div>
      </div>

      <div class="cases">
        <a class="case" href="https://apps.apple.com/in/app/lorrynow/id6746252731" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/swifthaul/2.jpg" alt="Onward logistics booking and tracking screens" width="322" height="696"></div>
          <div class="case-body"><p class="meta">Logistics · SwiftUI · iOS · EN + AR · 2024</p><h3>Onward</h3><p>Built the customer-facing booking, tracking, wallet, and bilingual service flows for a live logistics marketplace. On-demand logistics booking for time-sensitive moves.</p><span class="case-link">Open in App Store</span></div>
        </a>
        <a class="case" href="https://maazsurti.com/slate/" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/slate/2.jpg" alt="Slate accounting product screens with inventory and reporting" width="320" height="696"></div>
          <div class="case-body"><p class="meta">Accounting · Flutter · Android · iOS · Web · 2026</p><h3>Slate</h3><p>Built end to end: Flutter app for Android, iOS, and web, a local-first database on drift/SQLite, quick-sale flows, inventory, reporting, customer credit, localization, and an interactive web showcase.</p><span class="case-link">Open live demo</span></div>
        </a>
      </div>
      <div class="cases2">
        <a class="case" href="https://apps.apple.com/in/app/secondhand-souq/id6741193174" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/loopmarket/1.jpg" alt="Second Bloom marketplace screens across phone and desktop" width="320" height="696"></div>
          <div class="case-body"><p class="meta">Marketplace · SwiftUI · iOS · macOS · visionOS · 2024</p><h3>Second Bloom</h3><p>Owned a multi-platform SwiftUI marketplace release across iPhone, macOS, and visionOS with localized buyer and seller flows.</p><span class="case-link">Open in App Store</span></div>
        </a>
        <a class="case" href="https://apps.apple.com/us/app/reflex-kuwait/id1640988212" target="_blank" rel="noopener">
          <div class="case-img"><img src="/screenshots/wellnest/1.jpg" alt="The Oasis member app screens for club services" width="321" height="696"></div>
          <div class="case-body"><p class="meta">Health &amp; Fitness · SwiftUI · UIKit · iOS · EN · 2022</p><h3>The Oasis</h3><p>Delivered a UIKit-based member app that makes club services easier to discover, navigate, and access on mobile.</p><span class="case-link">Open in App Store</span></div>
        </a>
      </div>

      <div class="more-row">
        <a class="more-item" href="https://apps.apple.com/in/app/vite-kuwait/id6755060002" target="_blank" rel="noopener"><img src="/screenshots/gatherly/1.jpg" alt="Plus One events app screen" width="322" height="696"><span><b>Plus One</b><span>Events · SwiftUI · 2025</span></span></a>
        <a class="more-item" href="https://apps.apple.com/in/app/fit-habibi/id6736990371" target="_blank" rel="noopener"><img src="/screenshots/motionfit/1.jpg" alt="Form fitness app screen" width="322" height="696"><span><b>Form</b><span>Health &amp; Fitness · 2024</span></span></a>
        <a class="more-item" href="https://apps.apple.com/us/app/petbook-kuwait/id6476278399" target="_blank" rel="noopener"><img src="/screenshots/pawline/1.jpg" alt="Milo and Co. pet services app screen" width="322" height="696"><span><b>Milo &amp; Co.</b><span>Pet Services · 2023</span></span></a>
      </div>
    </div>
  </section>

  <section class="block" id="stack">
    <div class="wrap compat">
      <div>
        <p class="kicker">Stack</p>
        <h2>Plug into the stack you already have.</h2>
        <p class="lede">What I work with, grouped by layer: front end, back end, release, and working mode.</p>
        <p class="compat-note">I work inside an existing product team, or as the single engineer who picks up the whole build.</p>
      </div>
      <div class="spec-table" role="table" aria-label="Stack specifications">
        <div class="row"><div class="lab">Front end</div><div class="val">Web and mobile surfaces: SvelteKit, TypeScript, JavaScript, SwiftUI, UIKit, React Native, Flutter</div></div>
        <div class="row"><div class="lab">Back end</div><div class="val">APIs, data, and business logic — REST APIs, API integration</div></div>
        <div class="row"><div class="lab">Surfaces</div><div class="val">Customer-facing product, internal tools, and the systems behind them</div></div>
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
      <p class="lede">Three steps from a short brief to a signed start.</p>
      <div class="steps">
        <article class="step"><div class="n">1</div><h3>Send the brief</h3><p>A short paragraph on the product, what you need built, and the ownership you want. No deck required.</p></article>
        <article class="step"><div class="n">2</div><h3>Intro call</h3><p>We check fit, scope, and engagement: full-time or contract, remote or hybrid.</p></article>
        <article class="step"><div class="n">3</div><h3>Plug in</h3><p>Agree ownership and start. One engineer takes the build from architecture and implementation through launch.</p></article>
      </div>
      <p class="cred">CURRENTLY — <strong>Lead Mobile Developer, Raw Code Developers (2020–Now), Kuwait City / Remote</strong></p>
    </div>
  </section>

  <section class="final">
    <div class="wrap final-in">
      <p class="kicker" style="color:#D6FF4B">Next step</p>
      <h2>Need a senior engineer for the whole build?</h2>
      <p>Send the role brief with the product context, what you need built, and how you want to engage. I’ll reply with fit and a clear next step.</p>
      <div class="ctas" style="margin-bottom:28px">
        <a class="btn btn-white btn-arrow" href="mailto:hello@maazsurti.com?subject=Role%20brief%20%E2%80%94%20full-stack%20product%20engineer">Send a role brief</a>
        <a class="mail-big" href="mailto:hello@maazsurti.com">hello@maazsurti.com</a>
      </div>
      <footer>
        <p class="f-id">Maaz Surti · Full-Stack Product Engineer · Kuwait City, remote or hybrid</p>
        <nav aria-label="Footer">
          <a href="https://github.com/maazsurti" target="_blank" rel="noopener">GitHub</a>
          <a href="https://linkedin.com/in/maazsurti" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://maazsurti.com/resume.pdf" target="_blank" rel="noopener">Resume</a>
          <a href="/">Building a product? Meet The Product Build →</a>
        </nav>
      </footer>
    </div>
  </section>
</main>
`

export function renderProductEngineer(): string {
  return `<style>${css}</style>${body}`
}
