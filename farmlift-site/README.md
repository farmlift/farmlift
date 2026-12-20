# Farm Lift International — Host-Ready Recruitment Site

A static, host-ready website for Farm Lift International (Blaine, Minnesota) with three application forms that submit directly to `farmliftinternational@gmail.com`.

## Folder structure

```
farmlift-site/
├── index.html              # Landing / portal page
├── apply.html              # Step 1: Candidate Application
├── verification.html       # Step 2: Candidate Verification (invite-only)
├── offer-response.html     # Step 3: Offer Response (invite-only)
├── api/
│   └── send.php            # Optional PHP backend (cPanel / shared host)
├── images/
│   ├── manifest.json       # Inventory of all 44 images (name, dims, alt, role, usedOn)
│   ├── flyer-recruitment-poster.png
│   ├── greenhouse-worker-strawberries.jpg
│   ├── tractor-worker-chicken.jpg
│   ├── role-*.jpg          # Role tiles (crop harvesting, greenhouse, fruit/veg picking)
│   └── gallery-*.jpg       # Remaining farm/livestock/tractor photos
├── netlify.toml            # Netlify config + security headers
├── vercel.json             # Vercel config + security headers
├── .nojekyll               # GitHub Pages: skip Jekyll processing
└── robots.txt
```

## Images

- `flyer-recruitment-poster.png` — recruitment flyer (index hero, offer-response header)
- `greenhouse-worker-strawberries.jpg` — greenhouse worker (apply.html header)
- `tractor-worker-chicken.jpg` — worker with chicken + tractor (verification.html header)
- `role-crop-harvesting.jpg`, `role-greenhouse-operations.jpg`, `role-fruit-vegetable-picking.jpg` — the three index role tiles
- Remaining images render in the index gallery so every image appears on the site

See `images/manifest.json` for the full inventory (original filename, dimensions, alt text, role, and where each image is used).

## How to host

### Option 1: Netlify (recommended — static, no backend config)
1. Upload the whole `farmlift-site/` folder to **Netlify Drop** (`app.netlify.com/drop`) or connect your Git repo to Netlify.
2. The forms post to `/api/send.php`. On Netlify (no PHP), `send.php` won't run — switch the `ENDPOINT` in each form's `<script>` to a Cloudflare Worker / Formspree / your own PHP host, or use Option 2.

### Option 2: cPanel / shared hosting with PHP
1. Upload everything to `public_html/`.
2. Make sure `api/submissions.csv` is writable by the web server (the script creates it; ensure the `api/` directory is writable).
3. Forms post to `/api/send.php` (same origin) — no monthly quota, email goes to `farmliftinternational@gmail.com`.
4. Protect `api/submissions.csv` from public access (e.g. `.htaccess` `deny from all` for `api/*.csv`).

### Option 3: Vercel / GitHub Pages / Cloudflare Pages
Static hosting works for the pages. For form delivery you need a backend endpoint — set `ENDPOINT` in each form to your Cloudflare Worker, Formspree, or PHP host. `.nojekyll` is included for GitHub Pages.

## Form submission endpoint

Each form sets `var ENDPOINT='/api/send.php';` at the top of its `<script>`. To switch backends (e.g. to a Cloudflare Worker), change that one line in each of `apply.html`, `verification.html`, and `offer-response.html`.

The payload includes `_subject`, `_replyto`, `_honey` (honeypot), `reference_id`, every named form field, and `full_text`. Success is detected via `res.ok && (res.d.success === true || res.d.success === 'true')`.

## Anti-fraud / no-fee notices

Every page and form states:
- Farm Lift International charges **no fee** to applicants.
- Applying does **not** guarantee a job or a visa.
- Visa/work-permit assistance only after a written contract is agreed, for available vacancies; approval is decided by government authorities.
- Official contact only: `farmliftinternational@gmail.com`. Never send passport copies, ID numbers, or bank details unless instructed through an official channel.

## Verification

Run a local static server from `farmlift-site/`:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000/`. Confirm all pages load, images resolve (no 404s), and the success/fail panels work. Test the honeypot by filling the hidden `_honey` field — it should report success without sending email.

## Backend quotas

The self-hosted PHP backend (`api/send.php`) has no monthly submission cap beyond your host's mail limits, making it suitable for 70+ submissions/day. If using a third-party form service, verify its free-tier limit first (e.g. FormSubmit free ≈ 50/month, too low for this volume).
