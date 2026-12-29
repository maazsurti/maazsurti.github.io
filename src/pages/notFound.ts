export const NOT_FOUND_TITLE = 'Page not found — Maaz Surti'

const css = `
.nf {
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: 32px;
  background: #0b0c0e;
  color: #f3efe6;
  font-family: "Instrument Sans", system-ui, sans-serif;
}
.nf-inner { width: min(620px, 100%); }
.nf-mark {
  display: inline-grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #d6ff4b;
  color: #111308;
  font-family: "DM Mono", monospace;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 32px;
}
.nf-kicker {
  font-family: "DM Mono", monospace;
  font-size: 11px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #a3a296;
  margin: 0 0 14px;
}
.nf h1 {
  margin: 0;
  font-family: "Gabarito", sans-serif;
  font-weight: 800;
  font-size: clamp(46px, 8vw, 88px);
  line-height: .95;
  letter-spacing: -.02em;
}
.nf p {
  margin: 22px 0 0;
  max-width: 42ch;
  color: #a3a296;
  font-size: 18px;
  line-height: 1.55;
}
.nf a.back {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  margin-top: 32px;
  padding: 0 24px;
  border-radius: 999px;
  background: #d6ff4b;
  color: #111308;
  font-weight: 700;
  text-decoration: none;
  transition: transform .15s cubic-bezier(.22,1,.36,1);
}
.nf a.back:hover { transform: translateY(-2px); }
.nf a.back:active { transform: scale(.97); }
.nf a.back:focus-visible { outline: 2px solid #f3efe6; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .nf a.back { transition: none; }
}
`

export function renderNotFound(): string {
  return `<style>${css}</style>
    <main class="nf">
      <div class="nf-inner">
        <span class="nf-mark" aria-hidden="true">MS</span>
        <p class="nf-kicker">404</p>
        <h1>This page is not here.</h1>
        <p>The link may have moved, or the page never existed. Head back to the work.</p>
        <a class="back" href="/">Back to The Product Engineer</a>
      </div>
    </main>`
}
