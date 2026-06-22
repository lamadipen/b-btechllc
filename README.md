# B&BTech LLC Website

Production-oriented Next.js website for B&BTech LLC’s technology staffing and software-development services.

## Stack

- Next.js 16 App Router, React, and TypeScript
- Tailwind CSS v4 with CSS-variable design tokens
- shadcn/ui-compatible configuration and Radix primitives
- React Hook Form and Zod validation
- Lucide icons
- Vitest and Playwright

Public content is statically rendered where practical. Interactive JavaScript is limited to the accessible mobile menu, careers filters, and forms. Business details live in `src/content`, while form persistence is isolated behind `src/lib/integrations`.

Typography uses a modern system sans-serif stack to keep production builds network-independent and avoid font-loading layout shifts.

## Local setup

Requires Node.js 20.9 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: canonical production origin.
- `FORM_INTEGRATION`: currently `mock`; add an approved production adapter before changing it.
- `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `FIREBASE_STORAGE_BUCKET`: optional server-side Firebase Admin placeholders.
- `NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY`: optional App Check public site key.

Never expose Firebase Admin credentials through `NEXT_PUBLIC_` variables.

## Forms and Firebase readiness

All forms use React Hook Form and Zod in the browser and repeat validation in `/api/forms/[kind]`. The default mock adapter intentionally returns a clear “not connected” message and does not store personal data.

Before launch:

1. Install and initialize `firebase-admin` in a server-only adapter.
2. Save inquiries in a protected Firestore collection.
3. Stream resumes to a private Storage bucket with strict file type and size limits.
4. Add App Check verification, least-privilege security rules, access logging, retention, and deletion procedures.
5. Replace the mock selection in `src/lib/integrations/index.ts` only after the integration is tested.

## Quality commands

```bash
npm run format
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

## Deployment

### Vercel

1. Import the repository into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to the verified production origin.
3. Add approved integration secrets in project environment settings.
4. Run the default Next.js build.
5. Verify forms, redirects, metadata, `robots.txt`, and `sitemap.xml` on the preview deployment before promoting it.

### Other Node hosting

Run `npm run build`, then `npm start`. Use Node.js 20.9+, terminate TLS at the platform edge, and configure environment variables outside source control.

## Owner-provided information required before launch

- Verified business email, phone, address, hours, and LinkedIn URL
- Approved leadership details and images
- Real open jobs or removal of both demo postings
- Verified client testimonials
- Approved case studies and outcomes
- Final privacy policy and terms reviewed for operating jurisdictions
- Production form/CRM/ATS/email integration and data-retention rules
- Canonical production domain

## Logo preview

The standalone SVG system remains in `public/brand`. `brand-preview.html` provides a lightweight brand-only reference outside the Next.js application.
