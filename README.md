# Okasha Hashim — Portfolio

Personal portfolio built with **Next.js (App Router)**, **Motion**, **Lenis** and **three.js**.

## Stack

| Concern        | Choice                                                    |
| -------------- | --------------------------------------------------------- |
| Framework      | Next.js 16 · React 19 · TypeScript                        |
| Styling        | Tailwind CSS v4 (design tokens live in `globals.css`)     |
| Animation      | `motion` (scroll-linked, springs, layout/presence)        |
| Smooth scroll  | `lenis`, driven by Motion's frame loop                    |
| 3D             | `three` (plain, no wrapper) — `components/three`          |
| Fonts          | Self-hosted via `next/font/local` (no third-party request) |

## Develop

```bash
nvm use            # Node 22 (see .nvmrc)
npm install
cp .env.example .env.local
npm run dev
```

Scripts: `npm run lint` · `npm run typecheck` · `npm run build`

## Where to edit content

Everything you would normally change is in **`src/lib/site.ts`**: contact details, projects, stack, experience.
Replace `public/img/portrait.jpg` and project screenshots in `public/img/`.

## Deploy (Vercel)

1. Import the repo in Vercel (framework preset: Next.js).
2. Add `NEXT_PUBLIC_SITE_URL` (your production domain) as an environment variable.
3. Every push to `main` deploys; every PR gets a preview URL. GitHub Actions (`.github/workflows/ci.yml`) runs lint,
   type-check, audit and build on each PR.

## Notes

- Old routes (`/about`, `/projects`, `/skills`, `/experience`, `/contact`) permanently redirect to the matching
  section of `/` (see `next.config.ts`) so there is a single canonical page for SEO.
- Security headers (HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
  are set in `next.config.ts`.
- Motion respects `prefers-reduced-motion`: smooth scroll, intro, cursor and 3D animation are disabled.
