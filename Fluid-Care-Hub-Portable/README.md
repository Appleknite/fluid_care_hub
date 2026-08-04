# Fluid Care Hub

Portable Astro source for the TEST Fluid Care Hub site. It contains the revised overview, the five updated thermic-fluid guides, and no FAQ route.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro, normally `http://localhost:4321`.

## Build for hosting

```bash
SITE_URL=https://your-domain.example npm run check
SITE_URL=https://your-domain.example npm run build
```

Upload the generated `dist/` folder to any static host such as Netlify, Vercel, Cloudflare Pages, GitHub Pages, or an ordinary web server. Set `SITE_URL` to the final public origin so canonical URLs and the sitemap are correct.
