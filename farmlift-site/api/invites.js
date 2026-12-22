import { randomBytes, timingSafeEqual } from 'node:crypto';
import { getUpstashConfig, redisCommand } from './_ratelimit.js';

const BASE_URL = 'https://farmlift-site.vercel.app';
const TOKEN_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function createToken() {
  let token = '';
  while (token.length < 32) {
    for (const byte of randomBytes(48)) {
      if (byte < 248) token += TOKEN_CHARS[byte % TOKEN_CHARS.length];
      if (token.length === 32) break;
    }
  }
  return token;
}

function readBody(body) {
  if (Buffer.isBuffer(body)) body = body.toString('utf8');
  if (typeof body === 'string') {
    try { return JSON.parse(body); } catch { return null; }
  }
  return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
}

function adminKeyMatches(supplied, expected) {
  if (typeof supplied !== 'string' || typeof expected !== 'string' || !expected) return false;
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function loadInvite(token) {
  const [value] = await redisCommand([['GET', `invite:${token}`]]);
  if (typeof value !== 'string') return null;
  try { return JSON.parse(value); } catch { return null; }
}

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const token = new URL(req.url, 'http://localhost').searchParams.get('check') || '';
    if (!/^[0-9A-Za-z]{32}$/.test(token)) return res.status(200).json({ valid: false });
    if (!getUpstashConfig()) return res.status(200).json({ valid: false });
    try {
      const record = await loadInvite(token);
      if (!record) return res.status(200).json({ valid: false });
      if (record.used || !Number.isFinite(record.exp) || record.exp <= Date.now()) {
        return res.status(410).json({ valid: false });
      }
      if (record.form !== 'verification' && record.form !== 'offer-response') {
        return res.status(200).json({ valid: false });
      }
      return res.status(200).json({ valid: true, form: record.form });
    } catch {
      return res.status(503).json({ valid: false });
    }
  }

  if (req.method === 'POST') {
    if (!adminKeyMatches(req.headers['x-admin-key'], process.env.ADMIN_KEY)) {
      return res.status(401).json({ message: 'Admin key required.' });
    }
    if (!getUpstashConfig()) return res.status(503).json({ message: 'Invite service unavailable.' });

    const body = readBody(req.body);
    const form = body?.form;
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const expiresDays = Number(body?.expires_days);
    if (form !== 'verification' && form !== 'offer-response') {
      return res.status(400).json({ message: 'form must be verification or offer-response.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'A valid email is required.' });
    }
    if (!Number.isInteger(expiresDays) || expiresDays < 1 || expiresDays > 365) {
      return res.status(400).json({ message: 'expires_days must be an integer from 1 to 365.' });
    }

    const token = createToken();
    const expiresSeconds = expiresDays * 86400;
    const record = { form, email, exp: Date.now() + expiresSeconds * 1000, used: false };
    try {
      await redisCommand([['SET', `invite:${token}`, JSON.stringify(record), 'EX', expiresSeconds, 'NX']]);
      const page = form === 'verification' ? 'verification' : 'offer-response';
      return res.status(200).json({ token, url: `${BASE_URL}/${page}?invite=${token}` });
    } catch {
      return res.status(503).json({ message: 'Invite service unavailable.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ message: 'Method not allowed.' });
}

export { loadInvite };
