# Emilio Jasso — Portfolio

Personal portfolio built with **Next.js 16** (App Router + Turbopack), **React 19.2**,
**Tailwind CSS 4** (CSS-first), **next-intl v4** (English / Spanish) and **next-themes**
(light / dark). Single-page layout with anchor navigation and per-locale routes.

## Requirements

- **Node.js 20.9+**
- **pnpm** (`corepack enable` or `npm i -g pnpm`)

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000 (redirects to /en)
```

Other scripts:

```bash
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint       # ESLint
```

## Project structure

```
src/
  app/
    [locale]/
      layout.tsx         # <html>/<body>, providers, metadata + hreflang
      page.tsx           # assembles the sections
      not-found.tsx      # localized 404
      [...rest]/page.tsx # unknown paths -> localized 404
    not-found.tsx        # global fallback 404
    globals.css          # Tailwind 4 @theme tokens + dark variant
    sitemap.ts / robots.ts
  components/             # Hero, About, Experience, Projects, Contact, Footer, toggles…
  content/data.ts        # non-translatable data (tech tags, links, project ids)
  i18n/
    routing.ts           # locales ['en','es'], defaultLocale 'en'
    request.ts           # loads messages per request
    navigation.ts        # locale-aware Link / useRouter / usePathname
  messages/
    en.json / es.json    # all visible copy
  proxy.ts               # next-intl middleware (Next 16 renames middleware.ts -> proxy.ts)
```

## Internationalization

All visible text lives in `src/messages/en.json` and `src/messages/es.json`.
English is the default and lives at the URL root (`/en`); Spanish is `/es`.
The header has an EN / ES toggle that preserves the current section anchor.

### Adding or editing translations

1. Add the key to **both** `en.json` and `es.json` (keys must match — types are
   generated from `en.json`).
2. Read it in a component with `useTranslations("namespace")`, e.g.
   `const t = useTranslations("hero"); t("tagline")`.
3. Non-translatable data (tech tags, repo/demo URLs, project ids) goes in
   `src/content/data.ts` and is joined to the copy by id / index.

### Adding a locale

Add the code to `routing.ts` (`locales`), create `messages/<code>.json`, done —
`generateStaticParams`, the sitemap and `hreflang` pick it up automatically.

## Theming

`next-themes` toggles a `.dark` class on `<html>` with an inline pre-paint script
(no flash on load). Tailwind 4's `@custom-variant dark` in `globals.css` binds the
`dark:` variant to that class. Colors are CSS variables in the `@theme` block —
edit those to rebrand. Light mode is white + warm orange; dark mode softens the
orange so it doesn't vibrate.

## Contact form

`src/components/ContactForm.tsx` posts to **Formspree**. Without configuration it
simulates a successful send (handy for local dev).

To wire it up:

1. Create a form at [formspree.io](https://formspree.io) and copy its endpoint,
   e.g. `https://formspree.io/f/xxxxxxxx`.
2. Add it to your environment:

   ```bash
   # .env.local
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```

3. Restart the dev server. Submissions now go to your Formspree inbox.

Any endpoint that accepts a `multipart/form-data` POST and returns JSON works —
swap the URL as needed.

## Assets to replace

- `public/portrait.jpg` — drop in a real photo, then swap the placeholder block
  in `src/components/About.tsx` for a `next/image` `fill` component.
- `public/cv-emilio-jasso.pdf` — replace the placeholder with your real CV.
- Update social / repo URLs in `src/content/data.ts`.

## Environment variables

| Variable | Purpose | Default |
|----------|---------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, OG | `http://localhost:3000` |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Contact form endpoint | none (simulated send) |

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects
   Next.js; no build config needed.
3. Set environment variables in **Project → Settings → Environment Variables**
   (`NEXT_PUBLIC_SITE_URL` to your production domain, and the Formspree endpoint).
4. Deploy. Both `/en` and `/es` are pre-rendered as static HTML.

Built with Next.js and Tailwind CSS.
