# Emvect Web (`emvect.wunnakyaw.dev`)

Official blueprint-styled landing page for [Emvect](https://github.com/HeronKyaw/emvect) — the zero-Docker native vector database manager, runtime supervisor, and multi-engine explorer.

## Stack

- **Vite 6** + **React 19** + **TypeScript** + **Tailwind CSS v4**
- **Deep Harbor Blueprint** (dark) & **Architectural Vellum** (light) design tokens aligned with `emvect/frontend/app/styles/theme.css`
- Live GitHub Releases API integration (`HeronKyaw/emvect`) with OS auto-detection and offline fallback

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to `emvect.wunnakyaw.dev` (Vercel)

1. Push this repository to GitHub (`HeronKyaw/emvect-web`).
2. Import into Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. In Vercel **Project Settings → Domains**, add `emvect.wunnakyaw.dev`.
4. Add a DNS `CNAME` record for `emvect` pointing to `cname.vercel-dns.com` in your `wunnakyaw.dev` DNS provider.
