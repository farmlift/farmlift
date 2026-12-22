import { Resend } from 'resend';
import { checkRateLimit, getUpstashConfig, redisCommand } from './_ratelimit.js';
import { loadInvite } from './invites.js';

const SKIP = new Set(['_honey', '_subject', '_replyto', '_turnstile', 'turnstile_token', 'invite_token']);
const INVITE_FORMS = new Set(['verification', 'offer-response']);

function getClientIp(req) {
  return String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
}

function getFormType(data) {
  if (['apply', 'verification', 'offer-response'].includes(data.form_type)) return data.form_type;
  const subject = String(data._subject || '').toLowerCase();
  if (subject.includes('verification')) return 'verification';
  if (subject.includes('offer') || subject.includes('response')) return 'offer-response';
  return 'apply';
}

function parseBody(body) {
  if (Buffer.isBuffer(body)) body = body.toString('utf8');
  if (typeof body === 'string') {
    try { return JSON.parse(body); } catch { return null; }
  }
  return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
}

function buildBody(data) {
  return Object.entries(data)
    .filter(([key]) => !SKIP.has(key))
    .map(([key, value]) => `${key}: ${value == null ? '' : typeof value === 'object' ? JSON.stringify(value) : value}`)
    .join('\n');
}

async function backupSubmission(data, formType, subject) {
  if (!getUpstashConfig()) return;
  const payload = Object.fromEntries(Object.entries(data).filter(([key]) => key !== 'full_text'));
  const entry = {
    ts: new Date().toISOString(),
    form_type: formType,
    reference_id: data.reference_id || '',
    subject,
    payload,
  };
  try {
    await redisCommand([
      ['LPUSH', 'farmlift:submissions', JSON.stringify(entry)],
      ['LTRIM', 'farmlift:submissions', '0', '9999'],
    ]);
  } catch {
    // Backup is best effort and must not change successful email delivery.
  }
}

export default async function handler(req, res) {
  const origin = req.headers.origin || '*';
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method not allowed.' });

  const data = parseBody(req.body);
  if (!data) return res.status(400).json({ success: false, message: 'Invalid JSON payload.' });
  if (data._honey) return res.status(200).json({ success: true });

  const formType = getFormType(data);
  const subject = typeof data._subject === 'string' && data._subject ? data._subject : 'Farm Lift submission';
  const ip = getClientIp(req);
  console.log('[send]', { ref: data.reference_id, subject, form: formType });

  const limit = await checkRateLimit(ip, formType);
  if (!limit.allowed) {
    return res.status(429).json({ success: false, message: 'Too many requests. Try again later.', retryAfter: limit.retryAfter });
  }

  const inviteToken = typeof data.invite_token === 'string' ? data.invite_token : '';
  let inviteRecord = null;
  if (INVITE_FORMS.has(formType)) {
    if (!/^[0-9A-Za-z]{32}$/.test(inviteToken)) {
      return res.status(403).json({ success: false, message: 'Invite invalid or expired.' });
    }
    try {
      inviteRecord = await loadInvite(inviteToken);
    } catch {
      inviteRecord = null;
    }
    if (!inviteRecord || inviteRecord.used || inviteRecord.form !== formType || !Number.isFinite(inviteRecord.exp) || inviteRecord.exp <= Date.now()) {
      return res.status(403).json({ success: false, message: 'Invite invalid or expired.' });
    }
  }

  // Keep the honeypot and invite-rejection paths available even when email delivery is not configured.
  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ success: false, message: 'RESEND_API_KEY is not configured' });
  }

  const replyTo = typeof data._replyto === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data._replyto)
    ? data._replyto : undefined;
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY || '';
  const turnstileToken = data.turnstile_token || '';
  if (turnstileSecret) {
    try {
      if (!turnstileToken) throw new Error('Missing token');
      const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret: turnstileSecret, response: turnstileToken, remoteip: ip }),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) throw new Error('Verification failed');
    } catch {
      return res.status(403).json({ success: false, message: 'Verification failed.' });
    }
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: 'Farm Lift Website <onboarding@resend.dev>',
      to: ['farmliftinternational@gmail.com'],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text: buildBody(data),
    });
    if (result?.error) throw new Error('Resend delivery failed');
    if (inviteRecord) {
      const remaining = Math.ceil((inviteRecord.exp - Date.now()) / 1000);
      if (remaining > 0) {
        try {
          await redisCommand([['SET', `invite:${inviteToken}`, JSON.stringify({ ...inviteRecord, used: true }), 'EX', remaining, 'XX']]);
        } catch {
          // The email path succeeded; a Redis marking issue must not report a failed delivery.
        }
      }
    }
    await backupSubmission(data, formType, subject);
    return res.status(200).json({ success: true });
  } catch {
    console.error('[send] delivery failed');
    return res.status(500).json({ success: false, message: 'Email delivery failed' });
  }
}
