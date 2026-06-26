# AGENTS.md — Project Architecture

## Overview

Single-page marketing/landing site for the book *Reseña de un humano hacia el mundo* by José Gabriel Melo Valbuena. Built with TanStack Start (React SSR) and Tailwind CSS v4, deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx      — Root shell: HTML lang="es", head meta, Google Fonts links
    index.tsx       — Entire landing page (hero, synopsis, editions, contact)
  styles.css        — Global CSS (Tailwind import + dark base reset)
public/
  assets/           — Static assets: book cover images, PDF download
netlify.toml        — Netlify build config
vite.config.ts      — Vite + TanStack Start + Tailwind + Netlify plugin
```

## Key Concepts

### File-Based Routing (TanStack Router)

- `__root.tsx` — Root layout wrapping all pages
- `index.tsx` — Route for `/` (entire landing page)

## Coding Conventions

- **Tailwind only** — no separate CSS modules or component-level stylesheets
- **Inline SVG icons** — icon components defined at the top of the route file, no icon library
- **Single route file** — the entire page lives in `src/routes/index.tsx`; no sub-routes needed
- **Spanish copy** — all user-facing text is in Spanish (Colombian market)

## Non-obvious Decisions

- `font-['Playfair_Display']` uses Tailwind's arbitrary value syntax since the font isn't registered as a Tailwind theme token — it's loaded via Google Fonts in `__root.tsx`
- `color-scheme: dark` is set in CSS root to prevent flash of white background on load
- The floating contact strip uses `fixed bottom-6 right-6 z-50` — it must stay above all page content
- Book cover images (`/assets/tapa-dura.png`, `/assets/relleno.png`) and the PDF (`/assets/resena-de-un-humano-hacia-el-mundo.pdf`) must be placed in `public/assets/` — they are referenced as static paths, not imported through Vite

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
```

For full Netlify feature emulation:

```bash
netlify dev --port 8889
```
