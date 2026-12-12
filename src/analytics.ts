const DEFAULT_SCRIPT_HOST = 'https://cloud.umami.is/script.js'

export function initAnalytics(): void {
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
