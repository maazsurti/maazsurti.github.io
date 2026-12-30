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
  'product-engineer': 'role brief',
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

interface BriefFields {
  name: string
  email: string
  phone: string
  company: string
  offer: Offer
  needs: string[]
  message: string
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => {
    switch (char) {
      case '&':
        return '&amp;'
      case '<':
        return '&lt;'
      case '>':
        return '&gt;'
      case '"':
        return '&quot;'
      default:
        return '&#39;'
    }
  })
}

function buildPlainText(fields: BriefFields, needLabels: string[]): string {
  return [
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
    '',
    `Reply directly to this email to reach ${fields.name} (${fields.email}).`,
  ].join('\n')
}

function buildHtmlEmail(fields: BriefFields, needLabels: string[]): string {
  const esc = escapeHtml
  const copy =
    fields.offer === 'launchsmith'
      ? {
          mark: 'LS',
          brand: 'Launchsmith',
          eyebrow: 'LAUNCHSMITH · NEW BRIEF',
          headline: 'New Launchsmith build',
          needs: 'What the build needs',
        }
      : {
          mark: 'PE',
          brand: 'The Product Engineer',
          eyebrow: 'THE PRODUCT ENGINEER · NEW ROLE BRIEF',
          headline: 'New role brief',
          needs: 'How they want to work together',
        }
  const chips = needLabels.length
    ? needLabels
        .map(
          label =>
            `<span style="display:inline-block;margin:0 6px 8px 0;padding:7px 12px;border:1px solid #4C5C23;border-radius:999px;background-color:#1F2714;color:#D6FF4B;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;line-height:1.2;">${esc(label)}</span>`,
        )
        .join('\n')
    : '<span style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#A3A296;">Not specified</span>'
  const optional = (value: string) =>
    value ? esc(value) : '<span style="color:#A3A296;">Not provided</span>'
  const contactRows = [
    ['Name', esc(fields.name)],
    [
      'Email',
      `<a href="mailto:${esc(fields.email)}" style="color:#D6FF4B;text-decoration:underline;">${esc(fields.email)}</a>`,
    ],
    ['Phone', optional(fields.phone)],
    ['Company / project', optional(fields.company)],
  ]
    .map(([label, value], index) => {
      const divider = index === 0 ? '' : 'border-top:1px solid #262B31;'
      return [
        '<tr>',
        `<td width="110" valign="top" style="width:110px;padding:11px 0;${divider}font-family:'Courier New',Courier,monospace;font-size:10px;font-weight:700;letter-spacing:1.2px;line-height:1.5;text-transform:uppercase;color:#A3A296;">${label}</td>`,
        `<td valign="top" style="padding:11px 0;${divider}font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#F3EFE6;word-break:break-word;">${value}</td>`,
        '</tr>',
      ].join('\n')
    })
    .join('\n')
  const message = esc(fields.message).replace(/\r?\n/g, '<br>')
  const subject = `New ${OFFER_LABELS[fields.offer]} from ${fields.name}`
  const preheader = `${esc(subject)} — reply to ${esc(fields.name)} at ${esc(fields.email)}`

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#0B0C0E;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;font-size:1px;line-height:1px;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0B0C0E" style="width:100%;background-color:#0B0C0E;">
<tr>
<td align="center" style="padding:32px 16px;">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" bgcolor="#15181C" style="width:100%;max-width:640px;background-color:#15181C;border:1px solid #262B31;border-radius:24px;">
<tr>
<td style="padding:32px 28px 30px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td width="40" valign="middle" bgcolor="#D6FF4B" style="width:40px;height:40px;border-radius:10px;background-color:#D6FF4B;color:#111308;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;line-height:40px;text-align:center;">${copy.mark}</td>
<td valign="middle" style="padding-left:12px;">
<div style="font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:700;line-height:1.2;color:#F3EFE6;">${copy.brand}</div>
<div style="margin-top:2px;font-family:'Courier New',Courier,monospace;font-size:10px;font-weight:700;letter-spacing:1.4px;line-height:1.4;text-transform:uppercase;color:#A3A296;">by Maaz Surti</div>
</td>
</tr>
</table>
<div style="height:1px;background-color:#262B31;line-height:1px;font-size:1px;margin:24px 0 26px;">&nbsp;</div>
<p style="margin:0 0 10px;font-family:'Courier New',Courier,monospace;font-size:11px;font-weight:700;letter-spacing:1.4px;line-height:1.5;text-transform:uppercase;color:#D6FF4B;">${copy.eyebrow}</p>
<h1 style="margin:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:32px;font-weight:800;letter-spacing:-0.8px;line-height:1.15;color:#F3EFE6;">${copy.headline} from ${esc(fields.name)}.</h1>
<p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#A3A296;">Sent from the brief form on maazsurti.com. Reply to this email to reach ${esc(fields.name)} directly.</p>
<p style="margin:30px 0 8px;font-family:'Courier New',Courier,monospace;font-size:10px;font-weight:700;letter-spacing:1.4px;line-height:1.5;text-transform:uppercase;color:#D6FF4B;">Contact</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
${contactRows}
</table>
<p style="margin:28px 0 10px;font-family:'Courier New',Courier,monospace;font-size:10px;font-weight:700;letter-spacing:1.4px;line-height:1.5;text-transform:uppercase;color:#D6FF4B;">${copy.needs}</p>
<div>
${chips}
</div>
<p style="margin:28px 0 10px;font-family:'Courier New',Courier,monospace;font-size:10px;font-weight:700;letter-spacing:1.4px;line-height:1.5;text-transform:uppercase;color:#D6FF4B;">Requirements</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:18px 20px;background-color:#0B0C0E;border:1px solid #262B31;border-left:3px solid #D6FF4B;border-radius:12px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:#E8E5DC;word-break:break-word;">${message}</td>
</tr>
</table>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;">
<tr>
<td bgcolor="#D6FF4B" style="border-radius:999px;background-color:#D6FF4B;">
<a href="mailto:${esc(fields.email)}" style="display:inline-block;padding:13px 24px;border-radius:999px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;line-height:1.2;color:#111308;text-decoration:none;">Reply to ${esc(fields.name)} &rarr;</a>
</td>
</tr>
</table>
<p style="margin:24px 0 0;font-family:'Courier New',Courier,monospace;font-size:10px;letter-spacing:0.8px;line-height:1.6;color:#A3A296;">Offer: ${OFFER_LABELS[fields.offer]} &middot; Reply-To: ${esc(fields.email)}</p>
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>`
}

async function sendBriefEmail(env: Env, fields: BriefFields): Promise<void> {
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
    const plain = buildPlainText(fields, needLabels)
    const html = buildHtmlEmail(fields, needLabels)
    const subject =
      'New ' +
      OFFER_LABELS[fields.offer] +
      ' from ' +
      headerSafe(fields.name)
    const boundary = `brief-${crypto.randomUUID()}`
    const mime = [
      'From: hello@maazsurti.com',
      'To: hello@maazsurti.com',
      `Reply-To: ${headerSafe(fields.email)}`,
      `Subject: ${subject}`,
      'MIME-Version: 1.0',
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      '',
      `--${boundary}`,
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
      '',
      plain,
      `--${boundary}`,
      'Content-Type: text/html; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
      '',
      html,
      `--${boundary}--`,
    ].join('\r\n')
    const dotStuffed = mime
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
      return fail('Name, email, and a short brief are required.', 400, origin)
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
