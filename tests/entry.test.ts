import { describe, it, expect } from 'vitest'

describe('app entry wiring', () => {
  it('boots The Product Engineer, opens the reserve Launchsmith offer, and handles unknown routes', async () => {
    const { navigate } = await import('../src/router')
    await import('../src/main')

    expect(document.title).toBe('The Product Engineer — Maaz Surti')
    expect(document.querySelector('#root h1')?.textContent?.trim()).toBe(
      'Your roadmap needs a product engineer.'
    )
    expect(document.querySelector('header lg-panel.nav')).not.toBeNull()
    expect(document.querySelector('a[href="/launchsmith"]')).not.toBeNull()
    expect(document.querySelectorAll('nav [href^="#"]').length).toBeGreaterThan(0)

    navigate('/launchsmith')
    expect(document.title).toBe('Launchsmith — Maaz Surti')
    expect(document.querySelector('#root h1')?.textContent?.trim()).toBe(
      'You’ve got a product to launch. I’ll build it.'
    )
    expect(document.querySelector('a[href="/"]')).not.toBeNull()

    navigate('/')
    expect(document.querySelector('#root h1')?.textContent).toContain(
      'Your roadmap needs a product engineer.'
    )

    navigate('/nope')
    expect(document.title).toBe('Page not found — Maaz Surti')
    expect(document.body.textContent).toContain('This page is not here.')
  })
})
