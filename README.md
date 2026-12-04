# Carlton City Cleaning

Website for Carlton City Cleaning Inc.

Stack: Next.js 16.4.5 (App Router, TypeScript), Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Brand

Brand tokens live in `app/globals.css` (`@theme`) and are available as Tailwind utilities, e.g. `bg-navy`, `text-blue`, `bg-sunbeam`.

| Token     | Name        | Hex       | Use                  |
|-----------|-------------|-----------|----------------------|
| `navy`    | Harbor Navy | `#0E2A47` | Primary              |
| `blue`    | Clear Blue  | `#1E6FD9` | Secondary            |
| `sunbeam` | Sunbeam     | `#FFC233` | Accent (fill only)   |
| `sky`     | Sky Wash    | `#D9ECFF` | Tint (fill only)     |
| `ink`     | Ink Slate   | `#14202E` | Body text            |
| `steel`   | Steel       | `#5B6B7C` | Muted text           |
| `mist`    | Mist        | `#F3F6FA` | Light surface        |

Typeface: Montserrat (via `next/font/google`).

Logos (Ripple C) are in `public/brand/`: `logo-primary`, `logo-primary-reverse` (for dark backgrounds), `logo-legal-inc`, `logo-legal-inc-reverse`, `logo-stacked`, `mark`, `app-icon`, `app-icon-light`. The favicon is `app/icon.svg`.

## Environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_BUSINESS_EMAIL` — business contact email
- `NEXT_PUBLIC_BUSINESS_PHONE` — business phone number

Read them via `@/lib/contact`. They are inlined at build time, so rebuild after changing them (and set them in your hosting provider's env settings).

## SEO

- Page titles, descriptions, canonical URLs, Open Graph and Twitter cards: `metadata` in `app/layout.tsx` and each `page.tsx`. Shared text lives in `lib/site.ts`.
- `app/sitemap.ts` → `/sitemap.xml`, `app/robots.ts` → `/robots.txt`, `app/manifest.ts` → `/manifest.webmanifest`.
- Social share image: `app/opengraph-image.tsx`. iOS home screen icon: `app/apple-icon.tsx`.
- LocalBusiness structured data (JSON-LD): `components/structured-data.tsx`, rendered on every page. Check it with Google's [Rich Results Test](https://search.google.com/test/rich-results).
- Set `SITE_URL` and the `BUSINESS_*` variables in `.env.example` in production. Without `SITE_URL`, production builds use https://www.carltoncitycleaning.com, Vercel previews use their own URL, and local dev uses localhost. Service areas default to Alberta, British Columbia and Saskatchewan.
- Add new pages to `app/sitemap.ts`.
