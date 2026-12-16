import { describe, it, expect } from 'vitest'

describe('app entry wiring', () => {
  it('boots The First Release, opens the reserve offer, and handles unknown routes', async () => {
    const { navigate } = await import('../src/router')
    await import('../src/main')

    expect(document.title).toBe('The First Release — Maaz Surti')
    expect(document.querySelector('#root h1')?.textContent?.trim()).toBe(
      'One developer for the website, app, admin panel, and backend.'
    )
    expect(document.querySelector('a[href="/product-engineer"]')).not.toBeNull()
    expect(document.querySelectorAll('nav [href^="#"]').length).toBeGreaterThan(0)

    navigate('/product-engineer')
    expect(document.title).toBe('The Product Engineer — Maaz Surti')
    expect(document.querySelector('#root h1')?.textContent?.trim()).toBe(
      'Your roadmap needs a product engineer.'
    )
    expect(document.querySelector('a[href="/"]')).not.toBeNull()

    navigate('/')
    expect(document.querySelector('#root h1')?.textContent).toContain('One developer')

    navigate('/nope')
    expect(document.title).toBe('Page not found — Maaz Surti')
    expect(document.body.textContent).toContain('This page is not here.')
  })
})
