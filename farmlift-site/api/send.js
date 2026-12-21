/**
 * api/send.js — Vercel serverless function (Node + Resend)
 * Alternative to api/send.php for static hosts (Vercel / Netlify).
 * Receives the same JSON payload as the HTML forms.
 *
 * Deploy: put this file at api/send.js, set env vars:
 *   RESEND_API_KEY  (from https://resend.com)
 *   ADMIN_EMAIL     (default farmliftinternational@gmail.com)
 *   FROM_EMAIL      (a verified Resend domain, e.g. no-reply@farmliftinternational.com)
 *   FROM_NAME       (default Farm Lift Website)
 *   TURNSTILE_SECRET (optional; leave empty to skip CAPTCHA)
 *
 * Then change ENDPOINT in each form's <script> from '/api/send.php' to '/api/send.js'.
 */

import { Resend } from 'resend';

const SKIP = ['_honey', '_subject', '_replyto', '_turnstile'];

// Upstash Redis REST rate limiting (free tier, no extra npm deps)
const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL || '';
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || '';
let rateLimitDisabledLogged = false;

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (xff) return xff.split(',')[0].trim();
  return req.socket.remoteAddress || 'unknown';
}

function getFormType(data) {
  if (data.form_type && ['apply', 'verification', 'offer-response'].includes(data.form_type)) {
    return data.form_type;
  }
  const subj = String(data._subject || '').toLowerCase();
  if (subj.includes('verification')) return 'verification';
  if (subj.includes('offer') || subj.includes('response')) return 'offer-response';
  return 'apply';
}

async function rateLimitCheck(req, formType) {
  if (!UPSTASH_URL || !UPSTASH_TOKEN) {
    if (!rateLimitDisabledLogged) {
      rateLimitDisabledLogged = true;
      console.log('rate limit disabled (no upstash env)');
    }
    return { allowed: true };
  }
  const ip = getClientIp(req);
  const buckets = [
    { key: `rl:${ip}:${formType}:short`, limit: 5, ttl: 600 },
    { key: `rl:${ip}:${formType}:hourly`, limit: 20, ttl: 3600 },
    { key: `rl:${ip}:${formType}:daily`, limit: 100, ttl: 86400 },
  ];
  for (const b of buckets) {
    try {
      const incrRes = await fetch(`${UPSTASH_URL}/incr/${b.key}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
      });
      const incrJson = await incrRes.json();
      const count = incrJson.result;
      if (count === 1) {
        await fetch(`${UPSTASH_URL}/expire/${b.key}/${b.ttl}`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
        });
      }
      if (count > b.limit) {
        return { allowed: false };
      }
    } catch {
      return { allowed: true };
    }
  }
  return { allowed: true };
}

function buildBody(data) {
  const lines = [];
  for (const [key, value] of Object.entries(data)) {
    if (SKIP.includes(key)) continue;
    if (value === null || value === undefined) {
      lines.push(`${key}: `);
    } else if (typeof value === 'object') {
      lines.push(`${key}: ${JSON.stringify(value)}`);
    } else {
      lines.push(`${key}: ${value}`);
    }
  }
  return lines.join('\n');
}

export default async function handler(req, res) {
  // CORS
  const origin = req.headers.origin || '*';
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Method not allowed' });
    return;
  }

  let data;
  if (typeof req.body === 'string') {
    try {
      data = JSON.parse(req.body);
    } catch {
      data = null;
    }
  } else if (Buffer.isBuffer(req.body)) {
    try {
      data = JSON.parse(req.body.toString('utf8'));
    } catch {
      data = null;
    }
  } else if (req.body && typeof req.body === 'object') {
    data = req.body;
  } else {
    data = null;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    res.status(400).json({ success: false, message: 'Invalid JSON payload' });
    return;
  }

  // Honeypot
  if (data._honey) {
    res.status(200).json({ success: true });
    return;
  }

  // Optional Turnstile
  const turnstileSecret = process.env.TURNSTILE_SECRET || '';
  const turnstileToken = data._turnstile || '';
  if (turnstileSecret && !turnstileToken) {
    res.status(400).json({ success: false, message: 'CAPTCHA required' });
    return;
  }
  if (turnstileSecret && turnstileToken) {
    try {
      const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken,
          remoteip: (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim(),
        }),
      });
      const verifyJson = await verify.json();
      if (!verifyJson || verifyJson.success !== true) {
        res.status(400).json({ success: false, message: 'CAPTCHA verification failed' });
        return;
      }
    } catch {
      res.status(400).json({ success: false, message: 'CAPTCHA verification failed' });
      return;
    }
  }

  // Safe logging: reference_id and subject only
  console.log('[send] accepted', { ref: data.reference_id, subject: data._subject });

  const formType = getFormType(data);
  const rl = await rateLimitCheck(req, formType);
  if (!rl.allowed) {
    res.status(429).json({ success: false, message: 'Too many requests. Try again later.' });
    return;
  }

  const to = process.env.ADMIN_EMAIL || 'farmliftinternational@gmail.com';
  const subject = data._subject || 'Farm Lift submission';
  const replyTo = data._replyto && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data._replyto)
    ? data._replyto : undefined;
  const body = buildBody(data);
  const fromEmail = process.env.FROM_EMAIL || 'no-reply@farmliftinternational.com';
  const fromName = process.env.FROM_NAME || 'Farm Lift Website';

  if (!process.env.RESEND_API_KEY) {
    res.status(500).json({ success: false, message: 'RESEND_API_KEY is not configured' });
    return;
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: `${fromName} <${fromEmail}>`,
      to: [to],
      reply_to: replyTo,
      subject,
      text: body,
    });
    if (result && result.error) {
      throw new Error(result.error.message || 'Resend delivery failed');
    }
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Email delivery failed' });
  }
}
