import { connect } from 'cloudflare:sockets'

interface Env {
  SMTP_PASS: string
}

type Offer = 'launchsmith' | 'product-engineer'

const ALLOWED_ORIGINS = new Set([
  'https://maazsurti.com',
  'https://www.maazsurti.com',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
])

const NEEDS: Record<Offer, Set<string>> = {
  launchsmith: new Set(['website', 'mobile', 'tools', 'backend', 'not-sure']),
  'product-engineer': new Set([
    'full-time',
    'contract',
    'remote',
    'hybrid',
    'not-sure',
  ]),
}

const NEED_LABELS: Record<string, string> = {
  website: 'Website',
  mobile: 'Mobile app',
  tools: 'Team tools',
  backend: 'Behind the scenes',
  'full-time': 'Full-time role',
  contract: 'Contract build',
  remote: 'Remote',
  hybrid: 'Hybrid',
  'not-sure': 'Not sure yet',
}

const OFFER_LABELS: Record<Offer, string> = {
  launchsmith: 'Launchsmith build',
  'product-engineer': 'Role brief',
}

const SMTP_HOST = 'smtppro.zoho.in'
const SMTP_PORT = 465
const SMTP_USER = 'hello@maazsurti.com'
const MAX_BODY_BYTES = 16 * 1024
const RATE_LIMIT = 8
const RATE_WINDOW_SECONDS = 3600

const rateWindow = new Map<string, { startedAt: number; count: number }>()
const encoder = new TextEncoder()
const decoder = new TextDecoder()

function isAllowedOrigin(origin: string): boolean {
  if (ALLOWED_ORIGINS.has(origin)) return true
  try {
    const url = new URL(origin)
    return (
      url.protocol === 'http:' &&
      (url.hostname === 'localhost' || url.hostname === '127.0.0.1')
    )
  } catch {
    return false
  }
}

function response(
  body: unknown,
  status: number,
  origin: string | null,
): Response {
  const headers: Record<string, string> = {
    'content-type': 'application/json; charset=utf-8',
    'x-content-type-options': 'nosniff',
    'cache-control': 'no-store',
  }
  if (origin && isAllowedOrigin(origin)) {
    headers['access-control-allow-origin'] = origin
    headers['access-control-allow-methods'] = 'POST, OPTIONS'
    headers['access-control-allow-headers'] = 'content-type'
    headers['access-control-max-age'] = '86400'
    headers.vary = 'Origin'
  }
  return new Response(JSON.stringify(body), { status, headers })
}

function fail(message: string, status: number, origin: string | null): Response {
  return response({ ok: false, error: message }, status, origin)
}

function isOffer(value: unknown): value is Offer {
  return value === 'launchsmith' || value === 'product-engineer'
}

function textField(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > 0 && trimmed.length <= max ? trimmed : null
}

function optionalField(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, max)
}

function headerSafe(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/[<>"']/g, '')
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  return (
    request.headers.get('cf-connecting-ip') ??
    forwarded?.split(',')[0]?.trim() ??
    'unknown'
  )
}

function readResponse(reader: ReadableStreamDefaultReader<Uint8Array>): Promise<string> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('SMTP timeout')), 12000)
    const finish = (fn: () => void) => {
      clearTimeout(timer)
      fn()
    }
    ;(async () => {
      let buffer = ''
      while (true) {
        const { value, done } = await reader.read()
        if (done) {
          finish(() => reject(new Error('SMTP closed')))
          return
        }
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\r\n')
        if (lines.slice(0, -1).some(line => /^\d{3} /.test(line))) {
          finish(() => resolve(buffer))
          return
        }
      }
    })().catch(error => finish(() => reject(error)))
  })
}

async function command(
  writer: WritableStreamDefaultWriter<Uint8Array>,
  reader: ReadableStreamDefaultReader<Uint8Array>,
  line: string,
  expected: number[],
): Promise<void> {
  await writer.write(encoder.encode(`${line}\r\n`))
  const reply = await readResponse(reader)
  if (!expected.includes(Number(reply.slice(0, 3)))) {
    throw new Error(`SMTP rejected ${line.split(' ')[0]}`)
  }
}

async function sendBriefEmail(env: Env, fields: {
  name: string
  email: string
  phone: string
  company: string
  offer: Offer
  needs: string[]
  message: string
}): Promise<void> {
  const socket = connect(
    { hostname: SMTP_HOST, port: SMTP_PORT },
    { secureTransport: 'on' },
  )
  const writer = socket.writable.getWriter()
  const reader = socket.readable.getReader()

  try {
    if (!(await readResponse(reader)).startsWith('220')) {
      throw new Error('SMTP greeting failed')
    }
    await command(writer, reader, 'EHLO maazsurti.com', [250])
    await command(writer, reader, 'AUTH LOGIN', [334])
    await writer.write(encoder.encode(`${btoa(SMTP_USER)}\r\n`))
    if (!(await readResponse(reader)).startsWith('334')) {
      throw new Error('SMTP user rejected')
    }
    await writer.write(encoder.encode(`${btoa(env.SMTP_PASS)}\r\n`))
    if (!(await readResponse(reader)).startsWith('235')) {
      throw new Error('SMTP authentication failed')
    }
    await command(writer, reader, 'MAIL FROM:<hello@maazsurti.com>', [250])
    await command(writer, reader, 'RCPT TO:<hello@maazsurti.com>', [250, 251])
    await command(writer, reader, 'DATA', [354])

    const needLabels = fields.needs.map(value => NEED_LABELS[value] ?? value)
    const lines = [
      `New ${OFFER_LABELS[fields.offer]}`,
      '',
      'Contact',
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone || '—'}`,
      `Company / project: ${fields.company || '—'}`,
      '',
      `Offer / page: ${fields.offer}`,
      `Need: ${needLabels.join(', ') || '—'}`,
      '',
      'Requirements',
      fields.message,
    ]
    const subject =
      'New ' +
      OFFER_LABELS[fields.offer] +
      ' from ' +
      headerSafe(fields.name)
    const headers = [
      'From: hello@maazsurti.com',
      'To: hello@maazsurti.com',
      `Reply-To: ${headerSafe(fields.email)}`,
      `Subject: ${subject}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
      '',
      lines.join('\n'),
    ].join('\r\n')
    const dotStuffed = headers
      .split('\n')
      .map(line => (line.startsWith('.') ? `.${line}` : line))
      .join('\n')
      .replace(/\r?\n/g, '\r\n')
    await writer.write(encoder.encode(`${dotStuffed}\r\n.\r\n`))
    if (!(await readResponse(reader)).startsWith('250')) {
      throw new Error('SMTP message rejected')
    }
    await command(writer, reader, 'QUIT', [221])
  } finally {
    reader.releaseLock()
    await writer.close().catch(() => {})
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin')

    if (request.method === 'OPTIONS') {
      if (origin && !isAllowedOrigin(origin)) {
        return fail('Origin not allowed', 403, null)
      }
      return new Response(null, {
        status: 204,
        headers: {
          'access-control-allow-origin': origin ?? '',
          'access-control-allow-methods': 'POST, OPTIONS',
          'access-control-allow-headers': 'content-type',
          'access-control-max-age': '86400',
          vary: 'Origin',
        },
      })
    }

    if (request.method !== 'POST') {
      return fail('Method not allowed', 405, origin)
    }
    if (origin && !isAllowedOrigin(origin)) {
      return fail('Origin not allowed', 403, null)
    }
    if (!request.headers.get('content-type')?.includes('application/json')) {
      return fail('Expected application/json', 415, origin)
    }

    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) {
      return fail('Payload too large', 413, origin)
    }

    let payload: Record<string, unknown>
    try {
      const parsed: unknown = JSON.parse(raw)
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        return fail('Invalid payload', 400, origin)
      }
      payload = parsed as Record<string, unknown>
    } catch {
      return fail('Invalid payload', 400, origin)
    }

    if (optionalField(payload.website, 200)) {
      return response({ ok: true }, 200, origin)
    }
    if (!isOffer(payload.offer)) {
      return fail('Unknown offer', 400, origin)
    }

    const name = textField(payload.name, 80)
    const email = textField(payload.email, 160)
    const message = textField(payload.message, 4000)
    if (!name || !email || !message) {
      return fail('Name, email and requirements are required', 400, origin)
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return fail('Enter a valid email address', 400, origin)
    }

    const allowedNeeds = NEEDS[payload.offer]
    const needs = Array.isArray(payload.needs)
      ? payload.needs
          .filter((value): value is string => typeof value === 'string')
          .filter(value => allowedNeeds.has(value))
          .slice(0, 8)
      : []

    const rateKey = clientIp(request)
    const now = Date.now()
    const recent = rateWindow.get(rateKey)
    if (recent && now - recent.startedAt < RATE_WINDOW_SECONDS * 1000) {
      if (recent.count >= RATE_LIMIT) {
        return fail('Too many submissions. Try again later.', 429, origin)
      }
      recent.count += 1
    } else {
      rateWindow.set(rateKey, { startedAt: now, count: 1 })
    }
    if (rateWindow.size > 1000) {
      for (const [key, entry] of rateWindow) {
        if (now - entry.startedAt >= RATE_WINDOW_SECONDS * 1000) {
          rateWindow.delete(key)
        }
      }
    }

    try {
      await sendBriefEmail(env, {
        name,
        email,
        phone: optionalField(payload.phone, 40),
        company: optionalField(payload.company, 120),
        offer: payload.offer,
        needs,
        message,
      })
    } catch {
      return fail('Brief could not be sent. Try again.', 502, origin)
    }

    return response({ ok: true }, 200, origin)
  },
}
