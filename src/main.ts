import '@fontsource/gabarito/700.css'
import '@fontsource/gabarito/800.css'
import '@fontsource/gabarito/900.css'
import '@fontsource/instrument-sans/400.css'
import '@fontsource/instrument-sans/500.css'
import '@fontsource/instrument-sans/600.css'
import '@fontsource/instrument-sans/700.css'
import '@fontsource/instrument-sans/400-italic.css'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import './index.css'
import './briefForm.css'
import { initAnalytics } from './analytics'
import { initBriefForm } from './briefForm'
import { mountHtml } from './dom'
import { LAUNCHSMITH_TITLE, renderProductBuild } from './pages/productBuild'
import { NOT_FOUND_TITLE, renderNotFound } from './pages/notFound'
import { PRODUCT_ENGINEER_TITLE, renderProductEngineer } from './pages/productEngineer'
import { type Route, startRouter } from './router'

const TITLES: Record<Route['name'], string> = {
  home: LAUNCHSMITH_TITLE,
  productEngineer: PRODUCT_ENGINEER_TITLE,
  notFound: NOT_FOUND_TITLE,
}

function resetScroll(): void {
  const id = location.hash.slice(1)
  const target = id ? document.getElementById(decodeURIComponent(id)) : null
  if (target) {
    target.scrollIntoView({ block: 'start', behavior: 'instant' })
    return
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

function render(route: Route): void {
  document.title = TITLES[route.name]

  if (route.name === 'home') {
    mountHtml('#root', renderProductBuild())
  } else if (route.name === 'productEngineer') {
    mountHtml('#root', renderProductEngineer())
  } else {
    mountHtml('#root', renderNotFound())
  }

  resetScroll()
}

startRouter(render)
initBriefForm()

function loadLiquidGlass(): void {
  if (typeof window === 'undefined' || typeof ResizeObserver === 'undefined') return
  const modulePath = '/liquidglass/components.js'
  void import(/* @vite-ignore */ modulePath).catch(() => {})
}

loadLiquidGlass()
initAnalytics()
