# Vedaant Software Technology

Official frontend-only corporate website for **Vedaant Software Technology** — a founder-led software development and digital solutions brand in India, and the creator of **Baniya Book** ([baniyabuk.com](https://baniyabuk.com)).

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (`strict: true`)
- **UI & Styling:** React, Tailwind CSS v4
- **Icons:** Lucide React
- **Motion:** `motion` (with `prefers-reduced-motion` support)
- **Architecture:** Frontend-only static rendering with typed local data files (`src/data/*`). No backend, database, CMS, or authentication system.

## Pages Included

- `/` — Home
- `/about` — About Us
- `/services` — Services
- `/solutions` — Industry & Domain Solutions
- `/portfolio` — Selected Experience & Project Contributions
- `/products` — Our Products (featuring Baniya Book)
- `/contact` — Contact Us (Direct Email, Phone, WhatsApp & Project Brief Builder)
- `/privacy-policy` — Privacy Policy
- `/terms` — Terms & Conditions
- Custom `404` page (`src/app/not-found.tsx`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Quality & Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Environment Variables (Optional)

Copy `.env.example` to `.env.local` if needed:

- `NEXT_PUBLIC_SITE_URL` — Public canonical URL once deployed (used for Open Graph, canonical links, `robots.txt`, and `sitemap.xml`).
- `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` — Optional third-party form submission URL (e.g., Formspree). When unset, the Contact page dispatches structured project briefs directly via `mailto:` and WhatsApp.

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`) in Vercel Project Environment Variables.
4. Deploy with the default Next.js build settings (`next build`).
