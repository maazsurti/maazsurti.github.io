export type Route =
  | { name: 'home' }
  | { name: 'launchsmith' }
  | { name: 'notFound' }

export type RouteListener = (route: Route, path: string) => void

const SPA_REDIRECTS: Record<string, string> = {
  '/product-engineer': '/',
}

const STATIC_REDIRECTS: Record<string, string> = {
  '/apps/slate': '/slate/',
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

export function staticRedirect(pathname: string): string | null {
  return STATIC_REDIRECTS[normalizePath(pathname)] ?? null
}

export function matchRoute(pathname: string): Route {
  const raw = normalizePath(pathname)
  const path = SPA_REDIRECTS[raw] ?? raw
  if (path === '/') return { name: 'home' }
  if (path === '/launchsmith') return { name: 'launchsmith' }
  return { name: 'notFound' }
}

let listener: RouteListener | null = null

function emit(): void {
  const raw = normalizePath(location.pathname)
  const target = SPA_REDIRECTS[raw]
  if (target) {
    history.replaceState(null, '', target + location.search + location.hash)
  }
  listener?.(matchRoute(location.pathname), location.pathname)
}

export function navigate(path: string, replace = false): void {
  const current = location.pathname + location.search + location.hash
  if (path === current) return

  if (replace) history.replaceState(null, '', path)
  else history.pushState(null, '', path)

  emit()
}

function isInterceptable(event: MouseEvent, anchor: HTMLAnchorElement): boolean {
  if (event.defaultPrevented || event.button !== 0) return false
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
  if (anchor.target && anchor.target !== '_self') return false
  if (anchor.hasAttribute('download')) return false

  let url: URL
  try {
    url = new URL(anchor.href, location.href)
  } catch {
    return false
  }

  if (url.origin !== location.origin) return false
  if (url.pathname === location.pathname && url.search === location.search && url.hash) {
    return false
  }
  return true
}

/** Routes in-page link clicks through the history API and reports every route change. */
export function startRouter(onRoute: RouteListener): () => void {
  listener = onRoute

  const onClick = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return

    const anchor = target.closest('a[href]')
    if (!(anchor instanceof HTMLAnchorElement)) return
    if (!isInterceptable(event, anchor)) return

    const url = new URL(anchor.href, location.href)
    event.preventDefault()
    navigate(url.pathname + url.search + url.hash)
  }

  const onPopState = () => emit()

  document.addEventListener('click', onClick)
  window.addEventListener('popstate', onPopState)
  emit()

  return () => {
    document.removeEventListener('click', onClick)
    window.removeEventListener('popstate', onPopState)
    listener = null
  }
}
