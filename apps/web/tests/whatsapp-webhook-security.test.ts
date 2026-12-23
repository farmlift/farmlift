import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import test from 'node:test'
import { constantTimeEqual, isWithinCustomerServiceWindow, verifyMetaWebhookSignature } from '../lib/whatsapp/webhook-security.ts'

const secret = 'test-only-secret-value'
const body = '{"object":"whatsapp_business_account","entry":[]}'
const signature = `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`

test('accepts a valid Meta raw-body SHA-256 signature', () => {
  assert.equal(verifyMetaWebhookSignature(body, signature, secret), true)
  assert.equal(verifyMetaWebhookSignature(new TextEncoder().encode(body), signature, secret), true)
})

test('rejects a signature when the body has changed', () => {
  assert.equal(verifyMetaWebhookSignature(`${body} `, signature, secret), false)
})

test('rejects malformed or absent signature headers', () => {
  assert.equal(verifyMetaWebhookSignature(body, '', secret), false)
  assert.equal(verifyMetaWebhookSignature(body, 'sha1=abc', secret), false)
  assert.equal(verifyMetaWebhookSignature(body, `sha256=${'0'.repeat(64)}`, secret), false)
})

test('compares verification tokens without accepting different lengths', () => {
  assert.equal(constantTimeEqual('verify-token', 'verify-token'), true)
  assert.equal(constantTimeEqual('verify-token', 'verify-token-extra'), false)
})

test('enforces the 24-hour customer-service window including exact expiry', () => {
  const now = Date.parse('2026-12-23T12:00:00.000Z')
  assert.equal(isWithinCustomerServiceWindow(new Date(now - 24 * 60 * 60 * 1000), now), true)
  assert.equal(isWithinCustomerServiceWindow(new Date(now - 24 * 60 * 60 * 1000 - 1), now), false)
  assert.equal(isWithinCustomerServiceWindow(new Date(now + 1), now), false)
  assert.equal(isWithinCustomerServiceWindow('not-a-date', now), false)
})
