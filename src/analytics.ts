const DEFAULT_SCRIPT_HOST = 'https://cloud.umami.is/script.js'

type EventData = Record<string, string | number | boolean>

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: EventData) => void
    }
  }
}

export function trackEvent(event: string, data?: EventData): void {
  if (typeof window === 'undefined') return
  window.umami?.track(event, data)
}

function currentPage(): string {
  return location.pathname.startsWith('/launchsmith') ? 'launchsmith' : 'product-engineer'
}

function proofName(href: string): string | null {
  if (href.includes('/slate/')) return 'slate'
  if (href.includes('lorrynow')) return 'onward'
  if (href.includes('secondhand-souq')) return 'second-bloom'
  if (href.includes('reflex-kuwait')) return 'the-oasis'
  if (href.includes('vite-kuwait')) return 'plus-one'
  if (href.includes('fit-habibi')) return 'form'
  if (href.includes('petbook-kuwait')) return 'milo-and-co'
  return null
}

function outboundTarget(href: string): string | null {
  if (href.includes('github.com/maazsurti')) return 'github'
  if (href.includes('linkedin.com/in/maazsurti')) return 'linkedin'
  if (href.includes('/resume.pdf')) return 'resume'
  return null
}

function bindClickEvents(): void {
  document.addEventListener('click', event => {
    const target = event.target
    if (!(target instanceof Element)) return

    const anchor = target.closest('a[href]')
    if (!(anchor instanceof HTMLAnchorElement)) return

    const rawHref = anchor.getAttribute('href') ?? ''
    if (rawHref === '/launchsmith') {
      trackEvent('offer_switch', { to: 'launchsmith' })
      return
    }
    if (rawHref === '/') {
      trackEvent('offer_switch', { to: 'product-engineer' })
      return
    }

    const proof = proofName(anchor.href)
    if (proof) {
      trackEvent('proof_click', { app: proof, page: currentPage() })
      return
    }

    const outbound = outboundTarget(anchor.href)
    if (outbound) {
      trackEvent('outbound_click', { target: outbound, page: currentPage() })
    }
  })
}

export function initAnalytics(): void {
  bindClickEvents()

  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID ?? ''
  if (!websiteId || import.meta.env.DEV) return

  const scriptHost = import.meta.env.VITE_UMAMI_SCRIPT_HOST || DEFAULT_SCRIPT_HOST
  const origin = new URL(scriptHost).origin
  const script = document.createElement('script')
  script.src = scriptHost
  script.defer = true
  script.dataset.websiteId = websiteId
  script.dataset.hostUrl = origin
  document.head.appendChild(script)

  const recorder = document.createElement('script')
  recorder.src = `${origin}/recorder.js`
  recorder.defer = true
  recorder.dataset.websiteId = websiteId
  document.head.appendChild(recorder)
}
