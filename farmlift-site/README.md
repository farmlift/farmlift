# Farm Lift International — Host-Ready Recruitment Site

Static landing/portal + three application forms (apply, verification, offer-response) that submit directly to `farmliftinternational@gmail.com`.

## Vercel form service

- **Deployment status:** Configured in Vercel project `farmlift-brqt` with repository root directory `farmlift-site`; production publication is still pending.
- **Repository:** `farmlift/farmlift` (site files are in the `farmlift-site/` directory).
- **Email endpoint:** `POST /api/send` uses Resend and sends from `onboarding@resend.dev` to `farmliftinternational@gmail.com`.
- **Invite endpoint:** `POST /api/invites` issues single-use links for `/verification` and `/offer-response`; `/apply` stays public.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes | Resend API credential used for delivery. Configure in Vercel; never place it in source or logs. |
| `UPSTASH_REDIS_REST_URL` | No | Enables per-form rate limits, invite storage, and the bounded submission backup. |
| `UPSTASH_REDIS_REST_TOKEN` | No | Enables the same Upstash features; configure together with the URL. |
| `ADMIN_KEY` | No | Required to issue invites through `POST /api/invites`. |
| `TURNSTILE_SITE_KEY` | No | Set the `TURNSTILE_SITE_KEY` constant at the top of each form script to render the widget. |
| `TURNSTILE_SECRET_KEY` | No | Enables server-side Turnstile verification when the site key is configured. |

Upstash is optional. Without both Upstash values, rate limiting is disabled, invite issuance is unavailable, and Redis backup is skipped. Rate buckets are 5 requests per 10 minutes, 20 per hour, and 100 per day for each IP and form type.

After production is published and `ADMIN_KEY` is configured, issue a verification invite from a trusted shell (do not paste its value into documentation or logs). Replace `<production-domain>` with the verified live form host:

```bash
curl -X POST 'https://<production-domain>/api/invites' \
  -H "x-admin-key: ${ADMIN_KEY}" \
  -H 'Content-Type: application/json' \
  --data '{"form":"verification","email":"candidate@example.com","expires_days":14}'
```

For an offer response, change `form` to `offer-response`. The response includes the single-use invitation URL.

### Switching to a verified sender domain later

After the sending domain is verified in Resend, set Vercel's `FROM_EMAIL` environment variable and change the single `from:` line in `api/send.js`:

```diff
-      from: 'Farm Lift Website <onboarding@resend.dev>',
+      from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
```

### Pre-launch checklist

- [ ] Confirm `RESEND_API_KEY` is configured in Vercel without exposing its value.
- [ ] Confirm the sender stays `onboarding@resend.dev` and delivery stays addressed to `farmliftinternational@gmail.com` until a verified domain is approved.
- [ ] Add both Upstash variables if rate limiting, invite issuance, and backup are required.
- [ ] Add `ADMIN_KEY` if staff will issue verification or offer-response invites.
- [ ] Keep both Turnstile settings empty to leave the forms unchanged, or configure a matching site/secret key pair.
- [ ] Run `scripts/verify.sh` against the intended deployment and confirm the real test email in Gmail Inbox.
- [ ] Issue a test invite and confirm it expires or becomes unusable after a successful form submission.
- [ ] Confirm `/verification` and `/offer-response` do not expose form fields without a valid invite.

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

Each form POSTs JSON to `var ENDPOINT='/api/send';`. The payload includes `_subject`, `_replyto`, `_honey` (honeypot), `form_type`, `reference_id`, every named field, and `full_text`. Turnstile adds `turnstile_token` only when enabled; verification and offer-response include `invite_token`. Success is detected via `res.ok && (res.d.success === true || res.d.success === 'true')`. Retry reuses the same reference ID; failure shows Copy / mailto / Try again / Edit answers.

### Backend security (api/send.php)
- **SMTP via PHPMailer-style self-contained client** (no `mail()`). Requires `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`. If SMTP is not configured it returns 500 (it will not silently spam-folder).
- **Rate limiting**: 5 submissions / 10 min per IP (file-based counter).
- **Optional Turnstile**: set `TURNSTILE_SECRET` on the server and `TURNSTILE_SITE_KEY` in each form's JS; forms work without it (leave both empty).
- **Storage**: JSONL backup in a directory set by `DATA_DIR` (outside web root in production). `api/.htaccess` and `farmlift-data/.htaccess` deny direct access.
- **Security headers**: X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin.

### api/send.js (Vercel)
Uses Resend from `onboarding@resend.dev` to `farmliftinternational@gmail.com`. Required env var: `RESEND_API_KEY`. Optional env vars: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `ADMIN_KEY`, and `TURNSTILE_SECRET_KEY`; the site key is a constant in each form script. Upstash enables 5/10-minute, 20/hour, and 100/day per-IP per-form limits, invite storage, and bounded backup. Vercel's clean URL serves `/api/send` from `api/send.js`, so the forms keep working without editing `ENDPOINT`. The direct `/api/send.php` path is intentionally not used publicly because Vercel's platform firewall can challenge `.php` paths.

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
3. Set `TURNSTILE_SECRET` for `api/send.php`, or `TURNSTILE_SECRET_KEY` for the Vercel `api/send.js` endpoint.
4. Leave both empty to disable. The widget renders only when the site key is set.

## Deployment

The Vercel project root is configured to `farmlift-site/`; the form verification script defaults to the configured project domain, `https://farmlift-brqt.vercel.app`. The latest branch redeployment is ready, but Vercel SSO protects non-custom domains and no custom domain is attached. Production form routes have not been published. No `RESEND_API_KEY` is configured in Vercel, so real submissions cannot be delivered. Honeypot requests return success without sending email. Do not accept applications through this deployment until public production access and the sender credential are configured.

- **Netlify**: upload `farmlift-site/`; headers come from `netlify.toml`. Forms post to `/api/send` — **wrong for static Netlify** (no rewrite/function), so add a Netlify function or Worker/Resend endpoint for `/api/send`.
- **Vercel**: `farmlift-site` root with `vercel.json`; configure the variables in the table above. Vercel's clean URL serves `/api/send` from `/api/send.js`, and `.vercelignore` excludes the PHP file. No `ENDPOINT` edit is needed. The separate `apps/web` project is the main Farm Lift institutional site.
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
