import { describe, it, expect, beforeEach } from 'vitest'
import { matchRoute, navigate, startRouter, type Route } from '../src/router'

beforeEach(() => {
  history.replaceState(null, '', '/')
})

describe('matchRoute', () => {
  it('matches the home route with and without a trailing slash', () => {
    expect(matchRoute('/')).toEqual({ name: 'home' })
    expect(matchRoute('')).toEqual({ name: 'home' })
  })

  it('matches the reserve product-engineer route', () => {
    expect(matchRoute('/product-engineer')).toEqual({ name: 'productEngineer' })
    expect(matchRoute('/product-engineer/')).toEqual({ name: 'productEngineer' })
  })

  it('falls back to notFound for unknown paths', () => {
    expect(matchRoute('/nope')).toEqual({ name: 'notFound' })
    expect(matchRoute('/apps/slate')).toEqual({ name: 'notFound' })
  })
})

describe('routing', () => {
  it('reports the initial route on start', () => {
    const seen: Route[] = []
    const stop = startRouter(route => seen.push(route))

    expect(seen).toEqual([{ name: 'home' }])
    stop()
  })

  it('updates the url and notifies on navigate', () => {
    const seen: Route[] = []
    const stop = startRouter(route => seen.push(route))
    seen.length = 0

    navigate('/product-engineer')

    expect(location.pathname).toBe('/product-engineer')
    expect(seen.at(-1)).toEqual({ name: 'productEngineer' })
    stop()
  })

  it('ignores a navigate to the current url', () => {
    const seen: Route[] = []
    const stop = startRouter(route => seen.push(route))
    seen.length = 0

    navigate('/')

    expect(seen).toHaveLength(0)
    stop()
  })

  it('re-renders the current route on popstate', () => {
    const seen: Route[] = []
    const stop = startRouter(route => seen.push(route))

    history.pushState(null, '', '/product-engineer')
    window.dispatchEvent(new PopStateEvent('popstate'))

    expect(seen.at(-1)).toEqual({ name: 'productEngineer' })
    stop()
  })

  it('intercepts plain same-origin page links', () => {
    const seen: Route[] = []
    const stop = startRouter(route => seen.push(route))
    seen.length = 0

    const link = document.createElement('a')
    link.href = '/product-engineer'
    link.textContent = 'The Product Engineer'
    document.body.appendChild(link)

    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })
    link.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)
    expect(location.pathname).toBe('/product-engineer')
    expect(seen.at(-1)).toEqual({ name: 'productEngineer' })
    stop()
  })

  it('leaves same-page hash links to the browser', () => {
    const seen: Route[] = []
    const stop = startRouter(route => seen.push(route))
    seen.length = 0

    const link = document.createElement('a')
    link.href = '#receipts'
    link.textContent = 'Receipts'
    document.body.appendChild(link)

    let routerPrevented = true
    const observe = (event: MouseEvent) => {
      routerPrevented = event.defaultPrevented
      event.preventDefault()
    }
    window.addEventListener('click', observe)

    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })
    link.dispatchEvent(event)

    window.removeEventListener('click', observe)
    expect(routerPrevented).toBe(false)
    expect(seen).toHaveLength(0)
    stop()
  })

  it('stops reporting after teardown', () => {
    const seen: Route[] = []
    const stop = startRouter(route => seen.push(route))
    stop()
    seen.length = 0

    navigate('/product-engineer')

    expect(seen).toHaveLength(0)
  })
})
