# QQSUDA — deployment guide

This is a **fully static site** — `npm run build` produces a `dist/` folder of
plain HTML, CSS, JS and images. There is **no backend, no database, no server-side
code**. You host the files anywhere that can serve static files over HTTPS
(government server, Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, …).

Content lives in the code; editors change it via `/admin` + Export and a redeploy
(see [EDITING.md](EDITING.md)).

---

## 1. Build

```bash
npm ci
npm run build      # → dist/
```
Upload the **contents of `dist/`** as the site root. (Stop the dev server first —
two Vite processes deadlock.)

## 2. HTTPS

Serve over **HTTPS** and redirect `http://` → `https://`. Recommended response
headers:
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`

## 3. SPA fallback (required for `/admin`)

Client-side routing means unknown paths (e.g. `/admin`, `/admin/sections/hero`) must
return **`/index.html`** with a 200 — but real asset requests (`/assets/*`) should
404 if missing, not return HTML.

**nginx**
```nginx
location /assets/ { try_files $uri =404; expires 1y; add_header Cache-Control "public, immutable"; }
location /        { try_files $uri $uri/ /index.html; }
```

**Apache** (`.htaccess`)
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]
RewriteRule ^ /index.html [L]
```

**Netlify / Vercel / Cloudflare Pages** do SPA fallback automatically (or add a
`_redirects` file: `/*  /index.html  200`). On most of these you also get free HTTPS
and a free subdomain to start; a custom domain (`qqsuda.com` / a `.gov.in`) can be
pointed at it later with no code change.

## 4. Content-Security-Policy

A baseline CSP is baked into the built `index.html` (`vite.config.ts`, build-only so
dev/HMR isn't blocked). For best protection also send it as a **response header**
(authoritative; can add `frame-ancestors`):

```
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data: blob:;
connect-src 'self';
frame-src https://www.openstreetmap.org;
frame-ancestors 'self';
object-src 'none';
base-uri 'self';
form-action 'self'
```
(`style-src 'unsafe-inline'` is for GSAP's inline styles + Google Fonts; `frame-src`
is the contact-section map. To drop the Google Fonts entries, self-host the fonts.)

## 5. Publishing content changes

There's no live editing for visitors — that's the trade-off of a static site. To
publish an edit: in `/admin` → **Export** `published.json` → put it at
`src/content/published.json` → **rebuild & redeploy** (repeat §1). See
[EDITING.md](EDITING.md).

## 6. A note on the admin login

The `/admin` login is a **soft gate** — credentials live in the shipped JavaScript,
so anyone can read them and there is no server to enforce access. It keeps casual
visitors out of the editor; it is **not** a security boundary. Since the published
content is public anyway and there's no database to protect, this is acceptable for
this site — but don't reuse a sensitive password (see `src/admin/staticAuth.ts`).

## 7. Go-live checklist
- [ ] HTTPS enforced; SPA fallback verified (refresh `/admin` → loads).
- [ ] CSP header set; no console CSP violations on the site or `/admin`.
- [ ] Content reviewed for truthfulness (every stat verified); placeholder links and
      the contact email replaced with real values.
- [ ] `published.json` reflects the intended live content.
