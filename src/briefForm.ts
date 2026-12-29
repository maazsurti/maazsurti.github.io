import { trackEvent } from './analytics'

type Offer = 'launchsmith' | 'product-engineer'

interface OfferCopy {
  eyebrow: string
  title: string
  lede: string
  legend: string
  messageLabel: string
  placeholder: string
  needs: ReadonlyArray<readonly [string, string]>
  submit: string
  success: string
}

const COPY: Record<Offer, OfferCopy> = {
  launchsmith: {
    eyebrow: 'Launchsmith',
    title: 'Tell me about your build.',
    lede: 'A few lines are enough. I’ll reply with a clear next step.',
    legend: 'What does the build need?',
    messageLabel: 'What are you building?',
    placeholder: 'What are you building, and what needs to be live first?',
    needs: [
      ['website', 'Website'],
      ['mobile', 'Mobile app'],
      ['tools', 'Team tools'],
      ['backend', 'Behind the scenes'],
    ],
    submit: 'Send the brief',
    success: 'Brief sent. I’ll read it and reply.',
  },
  'product-engineer': {
    eyebrow: 'The Product Engineer',
    title: 'Send a role brief.',
    lede: 'Tell me the product context and how you want to work together.',
    legend: 'How do you want to work together?',
    messageLabel: 'What do you need?',
    placeholder: 'The product, what you need built, and how you want to engage.',
    needs: [
      ['full-time', 'Full-time role'],
      ['contract', 'Contract build'],
      ['remote', 'Remote'],
      ['hybrid', 'Hybrid'],
    ],
    submit: 'Send the role brief',
    success: 'Brief sent. I’ll read it and reply.',
  },
}

const DEFAULT_ENDPOINT =
  'https://portfolio-brief-form.node-api.workers.dev/api/brief'
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

function toggleLabels(needs: ReadonlyArray<readonly [string, string]>): string {
  return needs
    .map(([value, label]) =>
      '<label class="bf-toggle"><input type="checkbox" name="needs" value="' +
      value +
      '"><span>' +
      label +
      '</span></label>'
    )
    .join('')
}

function markup(): string {
  return `
<div class="bf-overlay" data-bf-overlay hidden>
  <div class="bf-backdrop" data-bf-close></div>
  <section class="bf-dialog" id="brief" role="dialog" aria-modal="true" aria-labelledby="bf-title" aria-describedby="bf-lede">
    <button class="bf-close" type="button" data-bf-close aria-label="Close brief form">×</button>
    <div data-bf-form-view>
      <p class="bf-eyebrow" data-bf-eyebrow>Launchsmith</p>
      <h2 id="bf-title" data-bf-title>Tell me about your build.</h2>
      <p class="bf-lede" id="bf-lede" data-bf-lede>A few lines are enough.</p>

      <form class="bf-form" data-bf-form novalidate>
        <div class="bf-row">
          <label class="bf-field">
            <span class="bf-label">Your name <b aria-hidden="true">*</b></span>
            <input name="name" type="text" autocomplete="name" maxlength="80" required aria-describedby="bf-name-error">
            <span class="bf-error" id="bf-name-error" data-bf-error="name" hidden></span>
          </label>
          <label class="bf-field">
            <span class="bf-label">Email <b aria-hidden="true">*</b></span>
            <input name="email" type="email" autocomplete="email" inputmode="email" maxlength="160" required aria-describedby="bf-email-error">
            <span class="bf-error" id="bf-email-error" data-bf-error="email" hidden></span>
          </label>
        </div>

        <div class="bf-row">
          <label class="bf-field">
            <span class="bf-label">Phone <small>optional</small></span>
            <input name="phone" type="tel" autocomplete="tel" maxlength="40">
          </label>
          <label class="bf-field">
            <span class="bf-label">Company or project <small>optional</small></span>
            <input name="company" type="text" autocomplete="organization" maxlength="120">
          </label>
        </div>

        <p class="bf-privacy">We respect your privacy. Your info will not be sold to anyone.</p>

        <fieldset class="bf-toggles">
          <legend><span data-bf-legend>What does the build need?</span> <small>Pick any. Leave as is if you’re not sure.</small></legend>
          <div class="bf-toggle-grid" data-bf-needs></div>
        </fieldset>

        <label class="bf-field">
          <span class="bf-label" data-bf-message-label>What are you building? <b aria-hidden="true">*</b></span>
          <textarea name="message" rows="4" maxlength="4000" required aria-describedby="bf-message-error" data-bf-placeholder></textarea>
          <span class="bf-error" id="bf-message-error" data-bf-error="message" hidden></span>
        </label>

        <div class="bf-honeypot" aria-hidden="true">
          <label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label>
        </div>

        <p class="bf-error bf-form-error" data-bf-form-error role="alert" tabindex="-1" hidden></p>

        <div class="bf-actions">
          <button class="bf-submit" type="submit" data-bf-submit>Send the brief <span aria-hidden="true">→</span></button>
        </div>
      </form>
    </div>

    <div class="bf-success" data-bf-success hidden>
      <span class="bf-success-mark" aria-hidden="true">✓</span>
      <h2 tabindex="-1" data-bf-success-title>Brief sent. I’ll read it and reply.</h2>
      <p>Your details are on their way to Maaz. You’ll hear back at the email you gave.</p>
      <button class="bf-submit" type="button" data-bf-close>Done</button>
    </div>
  </section>
</div>
`
}

function required<T extends Element>(root: ParentNode, selector: string): T {
  return root.querySelector<T>(selector) as T
}

export function initBriefForm(): void {
  document.body.insertAdjacentHTML('beforeend', markup())

  const overlay = required<HTMLElement>(document, '[data-bf-overlay]')
  const dialog = required<HTMLElement>(overlay, '.bf-dialog')
  const formView = required<HTMLElement>(overlay, '[data-bf-form-view]')
  const form = required<HTMLFormElement>(overlay, '[data-bf-form]')
  const success = required<HTMLElement>(overlay, '[data-bf-success]')
  const successTitle = required<HTMLElement>(overlay, '[data-bf-success-title]')
  const formError = required<HTMLElement>(overlay, '[data-bf-form-error]')
  const submitButton = required<HTMLButtonElement>(overlay, '[data-bf-submit]')
  const needsBox = required<HTMLElement>(overlay, '[data-bf-needs]')
  const submitLabel = submitButton.innerHTML
  const endpoint = import.meta.env.VITE_BRIEF_ENDPOINT || DEFAULT_ENDPOINT

  let offer: Offer = 'launchsmith'
  let trigger: HTMLElement | null = null
  let previousOverflow = ''
  let submitting = false

  const field = (name: string) =>
    form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement

  function showError(name: string, message: string): void {
    const error = required<HTMLElement>(overlay, `[data-bf-error="${name}"]`)
    error.textContent = message
    error.hidden = false
    field(name).setAttribute('aria-invalid', 'true')
  }

  function clearErrors(): void {
    for (const error of overlay.querySelectorAll<HTMLElement>('[data-bf-error]')) {
      error.hidden = true
      error.textContent = ''
    }
    for (const input of form.querySelectorAll('[aria-invalid]')) {
      input.removeAttribute('aria-invalid')
    }
    formError.hidden = true
    formError.textContent = ''
  }

  function selectUnsure(selected: boolean): void {
    const unsure = required<HTMLInputElement>(form, 'input[value="not-sure"]')
    unsure.checked = selected
  }

  function configure(next: Offer): void {
    const copy = COPY[next]
    offer = next
    required<HTMLElement>(overlay, '[data-bf-eyebrow]').textContent = copy.eyebrow
    required<HTMLElement>(overlay, '[data-bf-title]').textContent = copy.title
    required<HTMLElement>(overlay, '[data-bf-lede]').textContent = copy.lede
    required<HTMLElement>(overlay, '[data-bf-legend]').textContent = copy.legend;
    (required<HTMLElement>(overlay, '[data-bf-message-label]').childNodes[0] as ChildNode).textContent =
      `${copy.messageLabel} `
    const message = field('message') as HTMLTextAreaElement
    message.placeholder = copy.placeholder
    needsBox.innerHTML = `${toggleLabels(copy.needs)}<label class="bf-toggle bf-toggle--unsure"><input type="checkbox" name="needs" value="not-sure"><span>Not sure yet</span></label>`
    submitButton.innerHTML = `${copy.submit} <span aria-hidden="true">→</span>`
    successTitle.textContent = copy.success
  }

  function briefLocation(source: HTMLElement): string {
    if (source.closest('header')) return 'nav'
    if (source.closest('.hero')) return 'hero'
    if (source.closest('.final')) return 'final'
    return 'other'
  }

  function open(next: Offer, source: HTMLElement): void {
    trigger = source
    configure(next)
    form.reset()
    selectUnsure(true)
    clearErrors()
    form.hidden = false
    formView.hidden = false
    success.hidden = true
    overlay.hidden = false
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    field('name').focus()
    trackEvent('brief_open', { offer: next, location: briefLocation(source) })
  }

  function close(): void {
    overlay.hidden = true
    document.body.style.overflow = previousOverflow
    clearErrors()
    form.reset()
    const source = trigger
    trigger = null
    source?.focus()
  }

  document.addEventListener('click', event => {
    const target = event.target
    if (!(target instanceof Element)) return

    if (target.closest('[data-bf-close]')) {
      close()
      return
    }

    const cta = target.closest('[data-brief]')
    if (!cta) return
    const value = cta.getAttribute('data-brief')
    if (value === 'launchsmith' || value === 'product-engineer') {
      event.preventDefault()
      open(value, cta as HTMLElement)
    }
  })

  needsBox.addEventListener('change', event => {
    const target = event.target
    if (!(target instanceof HTMLInputElement)) return
    if (target.value === 'not-sure') {
      if (target.checked) selectUnsure(true)
    } else if (target.checked) {
      selectUnsure(false)
    }
  })

  document.addEventListener('keydown', event => {
    if (overlay.hidden) return
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key !== 'Tab') return

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(element => !element.hidden && !element.closest('[hidden]'))
    if (focusable.length === 0) return
    const first = focusable[0] as HTMLElement
    const last = focusable.at(-1) as HTMLElement
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  })

  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (submitting) return
    clearErrors()

    const name = field('name').value.trim()
    const email = field('email').value.trim()
    const message = field('message').value.trim()
    let firstInvalid: HTMLElement | null = null

    if (!name) {
      showError('name', 'Enter your name.')
      firstInvalid = field('name')
    }
    if (!email) {
      showError('email', 'Enter your email.')
      firstInvalid ??= field('email')
    } else if (!EMAIL_PATTERN.test(email)) {
      showError('email', 'Enter a valid email address.')
      firstInvalid ??= field('email')
    }
    if (!message) {
      showError('message', 'Tell me a little about what you need.')
      firstInvalid ??= field('message')
    }
    if (firstInvalid) {
      trackEvent('brief_error', { offer, reason: 'validation' })
      firstInvalid.focus()
      return
    }

    const needs = Array.from(
      form.querySelectorAll<HTMLInputElement>('input[name="needs"]:checked')
    ).map(input => input.value)

    submitting = true
    form.setAttribute('aria-busy', 'true')
    submitButton.disabled = true
    submitButton.textContent = 'Sending…'
    const payload = {
      offer,
      name,
      email,
      phone: field('phone').value.trim(),
      company: field('company').value.trim(),
      needs,
      message,
      website: field('website').value,
    }

    try {
      const result = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data: unknown = await result.json().catch(() => ({}))
      const body = typeof data === 'object' && data !== null
        ? (data as { ok?: unknown; error?: unknown })
        : {}
      if (!result.ok || body.ok !== true) {
        throw new Error(
          typeof body.error === 'string'
            ? body.error
            : 'Brief could not be sent. Try again.'
        )
      }
      form.hidden = true
      success.hidden = false
      successTitle.focus()
      trackEvent('brief_submit', { offer, needs: needs.join(',') || 'none' })
    } catch (error) {
      trackEvent('brief_error', { offer, reason: 'network' })
      formError.textContent =
        error instanceof Error ? error.message : 'Brief could not be sent. Try again.'
      formError.hidden = false
      formError.focus()
    } finally {
      submitting = false
      form.removeAttribute('aria-busy')
      submitButton.disabled = false
      submitButton.innerHTML = submitLabel
    }
  })
}
