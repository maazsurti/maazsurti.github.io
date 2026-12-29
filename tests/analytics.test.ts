import { describe, it, expect, vi, beforeEach } from 'vitest'
import { initAnalytics, trackEvent } from '../src/analytics'

beforeEach(() => {
  document.body.innerHTML = ''
  history.replaceState(null, '', '/')
  window.umami = { track: vi.fn() }
})

describe('analytics', () => {
  it('forwards trackEvent calls to window.umami.track when available', () => {
    trackEvent('brief_open', { offer: 'product-engineer', location: 'hero' })
    expect(window.umami?.track).toHaveBeenCalledWith('brief_open', {
      offer: 'product-engineer',
      location: 'hero',
    })
  })

  it('tracks proof, outbound, and offer-switch link clicks via delegation', () => {
    initAnalytics()

    const proof = document.createElement('a')
    proof.href = 'https://maazsurti.com/slate/'
    document.body.appendChild(proof)
    proof.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))

    const outbound = document.createElement('a')
    outbound.href = 'https://maazsurti.com/resume.pdf'
    document.body.appendChild(outbound)
    outbound.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))

    const switcher = document.createElement('a')
    switcher.href = '/launchsmith'
    document.body.appendChild(switcher)
    switcher.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))

    expect(window.umami?.track).toHaveBeenCalledWith('proof_click', {
      app: 'slate',
      page: 'product-engineer',
    })
    expect(window.umami?.track).toHaveBeenCalledWith('outbound_click', {
      target: 'resume',
      page: 'product-engineer',
    })
    expect(window.umami?.track).toHaveBeenCalledWith('offer_switch', {
      to: 'launchsmith',
    })
  })
})
