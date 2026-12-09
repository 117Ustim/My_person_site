import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { acquireContactProtection, releaseContactProtection, type ContactProtectionPayload } from '../../../lib/contact-protection'

const contactChannels = ['email', 'telegram', 'whatsapp'] as const
type ContactChannel = (typeof contactChannels)[number]

type ContactPayload = {
  channel: ContactChannel
  name: string
  email: string
  message: string
  requestId?: string
}

type ContactValidationResult = ContactPayload | { honeypot: true }

const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
const requestIdPattern = /^[A-Za-z0-9_-]{16,80}$/
const maxRequestBodyLength = 16_384

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isContactChannel(value: unknown): value is ContactChannel {
  return typeof value === 'string' && contactChannels.includes(value as ContactChannel)
}

function validatePayload(value: unknown): ContactValidationResult | null {
  if (!isRecord(value)) return null

  const website = typeof value.website === 'string' ? value.website.trim() : ''

  if (website) {
    return { honeypot: true }
  }

  const name = typeof value.name === 'string' ? value.name.trim() : ''
  const email = typeof value.email === 'string' ? value.email.trim() : ''
  const message = typeof value.message === 'string' ? value.message.trim() : ''
  const requestId = typeof value.requestId === 'string' ? value.requestId.trim() : ''

  if (!isContactChannel(value.channel) || name.length < 2 || name.length > 80) return null
  if (!emailPattern.test(email) || email.length > 254) return null
  if (message.length < 3 || message.length > 3000) return null
  if (requestId && !requestIdPattern.test(requestId)) return null

  return { channel: value.channel, name, email, message, ...(requestId ? { requestId } : {}) }
}

async function deliverContact(payload: ContactPayload) {
  if (payload.channel === 'email') {
    const apiKey = process.env.RESEND_API_KEY
    const recipient = process.env.CONTACT_EMAIL ?? 'ustik72@gmail.com'
    const sender = process.env.CONTACT_FROM_EMAIL

    if (!apiKey || !sender) {
      throw new Error('Email delivery is not configured.')
    }

    const resend = new Resend(apiKey)
    const text = [
      'Новая заявка с сайта',
      '',
      `Имя: ${payload.name}`,
      `Email: ${payload.email}`,
      '',
      'Проект:',
      payload.message,
    ].join('\n')

    const { error } = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: payload.email,
      subject: `Новая заявка с сайта от ${payload.name}`,
      text,
    })

    if (error) {
      throw new Error('Email delivery failed.')
    }

    return {
      channel: payload.channel,
      status: 'sent' as const,
    }
  }

  if (payload.channel === 'telegram') {
    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!token || !chatId) {
      throw new Error('Telegram delivery is not configured.')
    }

    const text = [
      'Новая заявка с сайта',
      '',
      `Имя: ${payload.name}`,
      `Email: ${payload.email}`,
      '',
      'Проект:',
      payload.message,
    ].join('\n')

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    })

    let result: { ok?: boolean } = {}
    try {
      result = await response.json() as { ok?: boolean }
    } catch {
      result = {}
    }

    if (!response.ok || result.ok !== true) {
      throw new Error('Telegram delivery failed.')
    }

    return {
      channel: payload.channel,
      status: 'sent' as const,
    }
  }

  return { channel: payload.channel, status: 'stub' as const }
}

export async function POST(request: Request) {
  let body: unknown

  const declaredLength = Number(request.headers.get('content-length'))

  if (Number.isFinite(declaredLength) && declaredLength > maxRequestBodyLength) {
    return NextResponse.json({ ok: false, error: 'Contact payload is too large.' }, { status: 413 })
  }

  try {
    const rawBody = await request.text()

    if (rawBody.length > maxRequestBodyLength) {
      return NextResponse.json({ ok: false, error: 'Contact payload is too large.' }, { status: 413 })
    }

    body = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const payload = validatePayload(body)

  if (!payload) {
    return NextResponse.json({ ok: false, error: 'Invalid contact payload.' }, { status: 400 })
  }

  if ('honeypot' in payload) {
    return NextResponse.json({ ok: true, status: 'accepted', ignored: true }, { status: 202, headers: { 'Cache-Control': 'no-store' } })
  }

  let protection: Awaited<ReturnType<typeof acquireContactProtection>>

  try {
    protection = await acquireContactProtection(request, payload satisfies ContactProtectionPayload)
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Contact protection is temporarily unavailable.' },
      { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } },
    )
  }

  if (protection.status === 'rate-limited') {
    return NextResponse.json(
      { ok: false, error: 'Too many contact attempts. Please try again later.' },
      { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': String(protection.retryAfterSeconds) } },
    )
  }

  if (protection.status === 'duplicate') {
    return NextResponse.json({ ok: true, status: 'duplicate' }, { status: 409, headers: { 'Cache-Control': 'no-store' } })
  }

  try {
    const delivery = await deliverContact(payload)
    return NextResponse.json({ ok: true, ...delivery })
  } catch {
    try {
      await releaseContactProtection(protection.duplicateKey)
    } catch {
      // Ошибка очистки маркера не должна раскрывать детали Redis-клиенту.
    }

    return NextResponse.json({ ok: false, error: 'Contact delivery failed.' }, { status: 502 })
  }
}
