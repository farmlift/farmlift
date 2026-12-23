import { createHmac, timingSafeEqual } from 'node:crypto'

export function constantTimeEqual(left: string, right: string) {
  const a = Buffer.from(left)
  const b = Buffer.from(right)
  return a.length === b.length && timingSafeEqual(a, b)
}

export function verifyMetaWebhookSignature(rawBody: string | Uint8Array, signature: string, appSecret: string) {
  if (!signature.startsWith('sha256=') || !/^[a-f0-9]{64}$/i.test(signature.slice(7))) return false
  const expected = `sha256=${createHmac('sha256', appSecret).update(rawBody).digest('hex')}`
  return constantTimeEqual(signature.toLowerCase(), expected.toLowerCase())
}

export function isWithinCustomerServiceWindow(lastInboundAt: string | Date, nowMs = Date.now()) {
  const inboundMs = new Date(lastInboundAt).getTime()
  return Number.isFinite(inboundMs) && nowMs >= inboundMs && nowMs - inboundMs <= 24 * 60 * 60 * 1000
}
