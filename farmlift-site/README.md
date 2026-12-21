# Farm Lift International — Host-Ready Recruitment Site

Static landing/portal + three application forms (apply, verification, offer-response) that submit directly to `farmliftinternational@gmail.com`.

## Decision: which host and backend

Pick **one** path. The forms default to `/api/send.php` (PHP). Switch with one `ENDPOINT` edit per form if you choose another.

| Your host | Backend | Email transport |
|---|---|---|
| cPanel / shared PHP host / VPS | `api/send.php` (PHP + SMTP) | SMTP via env vars (recommended) |
| Vercel | `api/send.js` (Node + Resend) | Resend API |
| Netlify | `netlify/functions/send.js` (Node + Resend) | Resend API |
| Cloudflare Pages | Pages Function + Resend | Resend API |
| GitHub Pages | No server — needs external Worker/Formspree | — |

**Do not deploy `api/send.php` to a static host** (Netlify/Vercel/GitHub Pages) — static hosts do not execute PHP; the endpoint would 404. If you must use static hosting, switch `ENDPOINT` to `/api/send.js` (Vercel) or a Worker URL instead.

## Files

```
farmlift-site/
├── index.html                 # Landing / portal
├── apply.html                 # Step 1: Candidate Application
├── verification.html          # Step 2: Candidate Verification (invite-only)
├── offer-response.html        # Step 3: Offer Response (invite-only)
├── package.json               # Vercel/Node deps (Resend) + ESM
├── .vercelignore              # keeps api/send.php out of the Vercel build (PHP host only)
├── api/
│   ├── send.php               # PHP backend (SMTP) for cPanel; public route /api/send rewrites here
│   ├── send.js                # Vercel serverless function (Node + Resend)
│   ├── .htaccess              # rewrites /api/send to send.php; blocks php/jsonl/csv/log
│   └── (runtime: ../farmlift-data/ outside web root if configured)
├── farmlift-data/             # Runtime storage (JSONL + rate counters). .htaccess denies access.
│   └── .htaccess
├── images/
│   ├── manifest.json          # 15 base images: dims, alt, role, usedOn, webp variants, jpg fallback
│   └── *.jpg / *-1600.webp / *-1024.webp / *-480.webp
├── scripts/verify.py          # Pre-launch audit (pages, images, srcset, no mail(), manifest)
├── netlify.toml               # Netlify config + security headers
├── vercel.json                # Vercel config + security headers
├── .nojekyll                  # GitHub Pages: skip Jekyll
└── robots.txt
```

## Image handling

- **15 base images** (core 3: flyer + 2 worker photos; 3 role tiles; 9 gallery). All are unique (verified by MD5).
- Each image has a **WebP** rendition at 1600/1024/480 widths plus a **JPG fallback** (the flyer was a raw PNG; it is now WebP variants + JPG fallback — no raw PNG hero).
- HTML uses `srcset` + `sizes` (16 occurrences across pages) so the browser picks WebP when supported and falls back to JPG otherwise.
- See `images/manifest.json` for full inventory (original filename, dimensions, alt text, role, usedOn, variants, fallback).

## Forms / submission

Each form POSTs JSON to `var ENDPOINT='/api/send';`. On Apache that rewrites to `api/send.php`; on Vercel it rewrites to `api/send.js`. The public `/api/send` path avoids platform firewall rules that challenge direct `.php` paths. Payload includes `_subject`, `_replyto`, `_honey` (honeypot), `_turnstile` (optional), `reference_id`, every named field, and `full_text`. Success is detected via `res.ok && (res.d.success === true || res.d.success === 'true')`. Retry reuses the same reference ID; failure shows Copy / mailto / Try again / Edit answers.

### Backend security (api/send.php)
- **SMTP via PHPMailer-style self-contained client** (no `mail()`). Requires `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`. If SMTP is not configured it returns 500 (it will not silently spam-folder).
- **Rate limiting**: 5 submissions / 10 min per IP (file-based counter).
- **Optional Turnstile**: set `TURNSTILE_SECRET` on the server and `TURNSTILE_SITE_KEY` in each form's JS; forms work without it (leave both empty).
- **Storage**: JSONL backup in a directory set by `DATA_DIR` (outside web root in production). `api/.htaccess` and `farmlift-data/.htaccess` deny direct access.
- **Security headers**: X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin.

### api/send.js (Vercel)
Uses Resend. Env vars: `RESEND_API_KEY`, `ADMIN_EMAIL`, `FROM_EMAIL` (verified Resend domain), `FROM_NAME`, `TURNSTILE_SECRET` (optional). Same payload contract and honeypot/Turnstile handling. `package.json` pins the Resend SDK and ESM mode; Vercel's clean URL serves `/api/send` from `api/send.js`, so the forms keep working without editing `ENDPOINT`. The direct `/api/send.php` path is intentionally not used publicly because Vercel's platform firewall can challenge `.php` paths. For production rate limiting on Vercel enable Vercel Rate Limit or use Upstash/KV (the in-memory limiter is per-deployment).

## Email deliverability (SMTP + domain auth)

1. **Set SMTP env vars** on cPanel (or server config) using your host's SMTP or Resend SMTP (`smtp.resend.com:465`, user `resend`, pass = API key).
2. **From domain**: `FROM_EMAIL` should be a domain you own (e.g. `no-reply@farmliftinternational.com`), not gmail.com, so SPF/DKIM apply.
3. **DNS records** at your domain registrar for `farmliftinternational.com`:
   - **SPF**: `v=spf1 include:<your-email-provider> ~all` (single SPF record, not multiple).
   - **DKIM**: add the TXT record your email provider provides.
   - **DMARC**: `_dmarc` TXT: `v=DMARC1; p=none; rua=mailto:dmarc@farmliftinternational.com` (start with p=none, then tighten to p=quarantine/reject after reviewing reports).
4. **Test**: submit a real form and confirm delivery to `farmliftinternational@gmail.com` **not in spam**. Check headers show SPF/DKIM pass.

## Cloudflare Turnstile (optional CAPTCHA)
1. Create a Turnstile site key in the Cloudflare dashboard (free).
2. Set `TURNSTILE_SITE_KEY` at the top of each form's `<script>` (`var TURNSTILE_SITE_KEY='...'`).
3. Set `TURNSTILE_SECRET` server-side (`api/send.php` env or `api/send.js` env).
4. Leave both empty to disable. The widget renders only when the site key is set.

## Deployment

Live: https://farmlift-site.vercel.app (project `krapay/farmlift-site`, deployment `dpl_HeKAGqTwEwwQBygfp1gkZLak2pzw`). The form endpoint is live at `/api/send` and fails closed with `RESEND_API_KEY is not configured` until a Resend key and verified sender domain are added. The provided Vercel team `team_aXPSI3ttZ8ml5T2bBw2Y9VoF` was not accessible from the current login (`krapay`); the site is deployed under `krapay` and can be moved in the Vercel dashboard if that team is required.

- **Netlify**: upload `farmlift-site/`; headers come from `netlify.toml`. Forms post to `/api/send` — **wrong for static Netlify** (no rewrite/function), so add a Netlify function or Worker/Resend endpoint for `/api/send`.
- **Vercel**: `farmlift-site` root with `vercel.json`; set env vars (Resend). Vercel's clean URL serves `/api/send` from `/api/send.js`, and `.vercelignore` excludes the PHP file so Vercel does not see a conflicting `api/send.php`/`api/send.js` path. No `ENDPOINT` edit is needed. The existing Vercel project `web` points at `apps/web`; create a separate project for `farmlift-site` (or move it to the repo root) rather than reusing `web`.
- **cPanel/PHP**: upload to `public_html/`; `api/.htaccess` rewrites `/api/send` to `send.php`. Set `DATA_DIR` outside `public_html` (e.g. `/home/user/farmlift-data`), configure SMTP env vars, ensure `.htaccess` files are not blocked by host restrictions.

## Pre-launch checklist

- [ ] Host/backend chosen and documented above (PHP vs Node/Resend).
- [ ] Image count ≤ 15 (met: 15 base images).
- [ ] Hero is WebP (flyer has -1600/-1024/-480.webp + jpg fallback; no raw PNG).
- [ ] `srcset` present on all pages (16 occurrences).
- [ ] `api/send.php` uses SMTP, not `mail()` (verify.py checks).
- [ ] `api/send.js` uses Resend (not mail()).
- [ ] `scripts/verify.py` passes with 0 failures.
- [ ] `DATA_DIR` set outside web root OR `farmlift-data/.htaccess` active; `api/.htaccess` active.
- [ ] SMTP env vars set; SPF/DKIM/DMARC configured for the From domain.
- [ ] Turnstile keys set (if using) or intentionally left empty.
- [ ] **One real test submission** arrives in `farmliftinternational@gmail.com` inbox (not spam).
- [ ] Honeypot filled → success shown, no email received.
- [ ] Honeypot empty → email received with all fields.

## Automated check

```bash
cd farmlift-site
python scripts/verify.py
```

Verifies: all pages HTTP 200, every referenced image exists, no orphan images, `api/send.php` does not use raw mail(), `srcset` present, manifest matches disk, base image count ≤ 15, and all manifest entries have alt/role/usedOn.
