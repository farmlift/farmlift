import { Resend } from 'resend';
import { checkRateLimit } from './_ratelimit.js';

const SKIP = new Set(['_honey', '_subject', '_replyto', '_turnstile']);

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

  // Keep the honeypot path available even when email delivery is not configured.
  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ success: false, message: 'RESEND_API_KEY is not configured' });
  }

  const formType = getFormType(data);
  const subject = typeof data._subject === 'string' && data._subject ? data._subject : 'Farm Lift submission';
  const ip = getClientIp(req);
  console.log('[send]', { ref: data.reference_id, subject, form: formType });

  const limit = await checkRateLimit(ip, formType);
  if (!limit.allowed) {
    return res.status(429).json({ success: false, message: 'Too many requests. Try again later.', retryAfter: limit.retryAfter });
  }

  const replyTo = typeof data._replyto === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data._replyto)
    ? data._replyto : undefined;
  const turnstileSecret = process.env.TURNSTILE_SECRET || '';
  const turnstileToken = data._turnstile || '';
  if (turnstileSecret && !turnstileToken) {
    return res.status(400).json({ success: false, message: 'CAPTCHA required' });
  }
  if (turnstileSecret && turnstileToken) {
    try {
      const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret: turnstileSecret, response: turnstileToken, remoteip: ip }),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) {
        return res.status(400).json({ success: false, message: 'CAPTCHA verification failed' });
      }
    } catch {
      return res.status(400).json({ success: false, message: 'CAPTCHA verification failed' });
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
    return res.status(200).json({ success: true });
  } catch {
    console.error('[send] delivery failed');
    return res.status(500).json({ success: false, message: 'Email delivery failed' });
  }
}
