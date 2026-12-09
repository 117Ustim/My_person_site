import { createHash } from 'node:crypto'
import { redisCommand } from './redis'

const ipWindowSeconds = 15 * 60
const emailWindowSeconds = 60 * 60
const duplicateWindowSeconds = 15 * 60
const maxRequestsPerIp = 5
const maxRequestsPerEmail = 3

export type ContactProtectionPayload = {
  channel: string
  email: string
  message: string
  requestId?: string
}

export type ContactProtectionResult =
  | { status: 'allowed'; duplicateKey: string }
  | { status: 'rate-limited'; retryAfterSeconds: number }
  | { status: 'duplicate' }

function hashValue(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get('x-vercel-forwarded-for')
    ?? request.headers.get('x-forwarded-for')
    ?? request.headers.get('x-real-ip')
    ?? 'unknown'

  return forwardedFor.split(',')[0].trim() || 'unknown'
}

async function incrementWithExpiry(key: string, lifetimeSeconds: number) {
  const count = Number(await redisCommand(['INCR', key]))

  if (count === 1) {
    await redisCommand(['EXPIRE', key, String(lifetimeSeconds)])
  }

  return count
}

export async function acquireContactProtection(request: Request, payload: ContactProtectionPayload): Promise<ContactProtectionResult> {
  const ipHash = hashValue(getClientIp(request))
  const emailHash = hashValue(payload.email.toLowerCase())
  const ipCount = await incrementWithExpiry(`person-site:contact:rate:ip:${ipHash}`, ipWindowSeconds)

  if (ipCount > maxRequestsPerIp) {
    return { status: 'rate-limited', retryAfterSeconds: ipWindowSeconds }
  }

  const emailCount = await incrementWithExpiry(`person-site:contact:rate:email:${emailHash}`, emailWindowSeconds)

  if (emailCount > maxRequestsPerEmail) {
    return { status: 'rate-limited', retryAfterSeconds: emailWindowSeconds }
  }

  const fingerprint = payload.requestId
    ? `request:${payload.requestId}`
    : `fingerprint:${payload.channel}:${payload.email.toLowerCase()}:${payload.message}`
  const duplicateKey = `person-site:contact:dedupe:${hashValue(fingerprint)}`
  const marker = await redisCommand([
    'SET',
    duplicateKey,
    'processing',
    'EX',
    String(duplicateWindowSeconds),
    'NX',
  ])

  if (marker !== 'OK') {
    return { status: 'duplicate' }
  }

  return { status: 'allowed', duplicateKey }
}

export async function releaseContactProtection(duplicateKey: string) {
  await redisCommand(['DEL', duplicateKey])
}
