# Vajjha Sai Krishna — Developer Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**, showcasing AI-powered Java Full Stack engineering projects, certifications, resume preview, and direct Gmail contact.

## Structure
- `src/app/` — App Router pages, SEO metadata (`robots.ts`, `sitemap.ts`), and `/api/contact` (Gmail SMTP via `nodemailer`)
- `src/components/` — Modular portfolio sections (`Hero`, `About`, `Skills`, `Experience`, `Projects`, `Education`, `Achievements`, `ResumePreview`, `Contact`)
- `src/lib/` — Build-time Markdown loader (`content.ts`) and styling helpers
- `scripts/sync-assets.mjs` — Automatically syncs media and PDF assets from `My Details/` into `public/portfolio-assets/` on `predev` and `prebuild` for Edge CDN delivery
- `My Details/` — Single source of truth for profile data, projects, certifications, and resume PDF

## Local Setup
```bash
npm install
cp .env.example .env.local
# Add your 16-character Gmail App Password to GMAIL_APP_PASSWORD in .env.local
npm run dev
```

## Environment Variables
| Variable | Purpose |
|---|---|
| `GMAIL_USER` | Sender Gmail address (defaults to `vajjhasaikrishna@gmail.com`) |
| `GMAIL_APP_PASSWORD` | Server-only Gmail App Password for `/api/contact` |
| `CONTACT_TO_EMAIL` | Destination Gmail address (defaults to `GMAIL_USER`) |
| `NEXT_PUBLIC_SITE_URL` | Optional canonical site URL for Open Graph, `robots.txt`, and `sitemap.xml` |

## Deployment (Vercel)
```bash
npm run build
vercel --prod
```
Static pages and `/portfolio-assets/*` deploy directly to Vercel Edge CDN, with `/api/contact` running as the sole serverless route.
