# Aqua Lab — Corporate Website

Premium Arabic RTL corporate website for Aqua Lab — hygiene, sanitation, and water treatment solutions across Kuwait, Saudi Arabia, and the GCC.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion + Lenis
- MDX (content hub)

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Production site URL (e.g. `https://your-site.netlify.app`) |
| `NEXT_PUBLIC_STORE_URL` | External store (Shopify/WooCommerce) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (no `+`) |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Google Maps embed URL |

## Pages

- `/` — Homepage
- `/about` — About
- `/products` — Product catalog
- `/solutions` — B2B solutions
- `/industries` — Industries
- `/insights` — Content hub
- `/contact` — Contact
- `/quote` — RFQ form

## Deploy on Netlify

This project is configured for [Netlify’s Next.js runtime](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) (OpenNext). Config lives in [`netlify.toml`](netlify.toml).

### 1. Push to Git

Commit the repo including:

- `public/logo.png` and `public/about.png`
- `content/insights/*.mdx`
- `package-lock.json`

### 2. Connect on Netlify

1. [Netlify Dashboard](https://app.netlify.com/) → **Add new site** → **Import from Git**
2. Netlify should detect **Next.js** automatically.
3. Confirm build settings (or leave defaults — `netlify.toml` overrides):
   - **Build command:** `npm run build`
   - **Publish directory:** leave empty (the Next.js plugin sets this)
   - **Do not** enable “Next.js runtime” in the UI **if** you already use `[[plugins]]` in `netlify.toml` (avoids duplicate-plugin errors).

### 3. Environment variables

In **Site configuration → Environment variables**, add:

| Key | Example |
|-----|---------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-site.netlify.app` |
| `NEXT_PUBLIC_STORE_URL` | `https://store.aqualab.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `96522223333` |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | (your Maps embed URL) |

Redeploy after changing env vars.

### 4. Local Netlify CLI (optional)

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify dev
netlify deploy --build
```

### Troubleshooting

| Issue | Fix |
|-------|-----|
| `Plugin "@netlify/plugin-nextjs" must not be specified twice` | Remove duplicate plugin from Netlify UI **or** `netlify.toml` — keep only one. |
| TypeScript / Tailwind not found during build | `NPM_CONFIG_PRODUCTION=false` is set in `netlify.toml` to install devDependencies. |
| Build runs out of memory | `NODE_OPTIONS=--max-old-space-size=4096` is set in `netlify.toml`. |
| Wrong publish directory | Do **not** set publish to `.next` manually; use the Next.js plugin. |
| Images 404 | Ensure `public/logo.png`, `public/about.png` are committed. |

## Build locally

```bash
npm run build
npm run start
```
