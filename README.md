# Reseña de un humano hacia el mundo

Landing page for the book *Reseña de un humano hacia el mundo* by José Gabriel Melo Valbuena — a theoretical work spanning psychology, biology, mathematics, theology, and quantum physics.

## Technologies

- [TanStack Start](https://tanstack.com/start) — full-stack React framework
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
- [Vite](https://vite.dev/) — build tool
- Deployed on [Netlify](https://netlify.com)

## Features

- Hero section with book cover, download CTA, and physical edition link
- Synopsis section with thematic questions
- Editions section (hardcover collector + standard paperback) with pricing in COP
- Contact section (WhatsApp + Instagram)
- Floating contact strip always visible in the bottom-right corner

## Running locally

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`.

To run with full Netlify feature emulation:

```bash
netlify dev --port 8889
```

## Assets

Place book cover images in `public/assets/`:
- `tapa-dura.png` — hardcover edition image
- `relleno.png` — supplementary fill image
- `resena-de-un-humano-hacia-el-mundo.pdf` — downloadable digital edition
