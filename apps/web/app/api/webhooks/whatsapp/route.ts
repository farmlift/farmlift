import { createClient } from '@supabase/supabase-js'
import { constantTimeEqual, verifyMetaWebhookSignature } from '@/lib/whatsapp/webhook-security'

function configured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const verifyToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN
  const appSecret = process.env.META_APP_SECRET
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  if (!url || !serviceKey || !verifyToken || !appSecret || !phoneNumberId) return null
  return { url, serviceKey, verifyToken, appSecret, phoneNumberId }
}

export async function GET(request: Request) {
  const settings = configured()
  if (!settings) return new Response('Webhook not configured', { status: 503 })
  const url = new URL(request.url)
  const mode = url.searchParams.get('hub.mode')
  const token = url.searchParams.get('hub.verify_token')
  const challenge = url.searchParams.get('hub.challenge')
  if (mode !== 'subscribe' || !token || !constantTimeEqual(token, settings.verifyToken) || !challenge) {
    return new Response('Forbidden', { status: 403 })
  }
  return new Response(challenge, { status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  const settings = configured()
  if (!settings) return Response.json({ error: 'webhook_not_configured' }, { status: 503 })
  const declaredLength = Number(request.headers.get('content-length') ?? 0)
  if (declaredLength > 1_000_000) return Response.json({ error: 'payload_too_large' }, { status: 413 })
  const rawBody = await readBoundedBody(request, 1_000_000)
  if (!rawBody) return Response.json({ error: 'payload_too_large_or_empty' }, { status: 413 })
  const signature = request.headers.get('x-hub-signature-256') ?? ''
  if (!verifyMetaWebhookSignature(rawBody, signature, settings.appSecret)) return Response.json({ error: 'invalid_signature' }, { status: 401 })

  let body: unknown
  try { body = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(rawBody)) } catch { return Response.json({ error: 'invalid_json' }, { status: 400 }) }
  if (!isRecord(body) || body.object !== 'whatsapp_business_account' || !Array.isArray(body.entry)) {
    return Response.json({ error: 'unsupported_payload' }, { status: 400 })
  }

  const supabase = createClient(settings.url, settings.serviceKey, { auth: { autoRefreshToken: false, persistSession: false } })
  try {
    for (const entry of body.entry) {
      if (!isRecord(entry) || !Array.isArray(entry.changes)) continue
      for (const change of entry.changes) {
        if (!isRecord(change) || change.field !== 'messages' || !isRecord(change.value)) continue
        const value = change.value
        const metadata = isRecord(value.metadata) ? value.metadata : {}
        const receivedPhoneNumberId = typeof metadata.phone_number_id === 'string' ? metadata.phone_number_id : ''
        if (receivedPhoneNumberId !== settings.phoneNumberId) continue
        const messages = Array.isArray(value.messages) ? value.messages : []
        for (const message of messages) {
          if (!isRecord(message) || typeof message.id !== 'string' || typeof message.from !== 'string') continue
          const type = typeof message.type === 'string' ? message.type : 'unknown'
          const textBody = isRecord(message.text) && typeof message.text.body === 'string' ? message.text.body.slice(0, 5000) : null
          const media = isRecord(message[type]) && typeof message[type].id === 'string' ? message[type].id : null
          const timestamp = typeof message.timestamp === 'string' && /^\d{1,12}$/.test(message.timestamp) ? new Date(Number(message.timestamp) * 1000).toISOString() : new Date().toISOString()
          const { error } = await supabase.rpc('crm_ingest_whatsapp_message', {
            p_provider_message_id: message.id,
            p_from: message.from,
            p_timestamp: timestamp,
            p_message_type: type.slice(0, 40),
            p_text_body: textBody,
            p_media_id: media,
            p_phone_number_id: receivedPhoneNumberId,
          })
          if (error) throw new Error('whatsapp_message_persist_failed')
          const { error: eventError } = await supabase.from('crm_webhook_events').upsert({
            provider: 'meta_whatsapp', provider_event_id: message.id, event_type: 'message_received',
            processing_status: 'processed', processed_at: new Date().toISOString(),
            minimal_payload: { message_type: type.slice(0, 40), phone_number_id: receivedPhoneNumberId },
          }, { onConflict: 'provider,provider_event_id' })
          if (eventError) throw new Error('whatsapp_event_persist_failed')
        }
        const statuses = Array.isArray(value.statuses) ? value.statuses : []
        for (const status of statuses) {
          if (!isRecord(status) || typeof status.id !== 'string' || typeof status.status !== 'string') continue
          const timestamp = typeof status.timestamp === 'string' && /^\d{1,12}$/.test(status.timestamp) ? new Date(Number(status.timestamp) * 1000).toISOString() : new Date().toISOString()
          const errors = Array.isArray(status.errors) ? status.errors : []
          const firstError = errors.length && isRecord(errors[0]) && typeof errors[0].code !== 'undefined' ? String(errors[0].code).slice(0, 80) : null
          const { data: applied, error } = await supabase.rpc('crm_apply_whatsapp_status', {
            p_provider_message_id: status.id,
            p_provider_status: status.status,
            p_provider_timestamp: timestamp,
            p_error_code: firstError,
          })
          if (error || applied !== true) throw new Error('whatsapp_status_persist_failed')
          const { error: eventError } = await supabase.from('crm_webhook_events').upsert({
            provider: 'meta_whatsapp', provider_event_id: `${status.id}:${status.status}:${timestamp}`, event_type: 'message_status',
            processing_status: 'processed', processed_at: new Date().toISOString(),
            minimal_payload: { status: status.status.slice(0, 40), phone_number_id: receivedPhoneNumberId },
          }, { onConflict: 'provider,provider_event_id' })
          if (eventError) throw new Error('whatsapp_event_persist_failed')
        }
      }
    }
  } catch {
    // 5xx asks Meta to retry; never log bodies, tokens, or customer content.
    return Response.json({ error: 'webhook_processing_failed' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
  return Response.json({ received: true }, { status: 200, headers: { 'Cache-Control': 'no-store' } })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function readBoundedBody(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  if (!request.body) return null
  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > maxBytes) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  if (!total) return null
  const output = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    output.set(chunk, offset)
    offset += chunk.byteLength
  }
  return output
}
