# B&BTech LLC Website

Production-oriented Next.js website for B&BTech LLC’s technology staffing and software-development services.

## Stack

- Next.js 16 App Router, React, and TypeScript
- Tailwind CSS v4 with CSS-variable design tokens
- shadcn/ui-compatible configuration and Radix primitives
- React Hook Form and Zod validation
- Lucide icons
- Vitest and Playwright

The entire application is statically exported to `out/`. Interactive JavaScript is limited to the accessible mobile menu, careers filters, and forms. Owner-editable content lives in JSON files under `src/content`.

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
- `NEXT_PUBLIC_FORM_ENDPOINT`: HTTPS endpoint from a form-to-email provider such as Formspree, Web3Forms, or Basin.
- `NEXT_PUBLIC_CONTACT_EMAIL`: recipient used by the email-client fallback when no provider endpoint is configured.

Variables prefixed with `NEXT_PUBLIC_` are included in browser code. Never place a private provider key or email account credential in them.

## Forms

All forms use React Hook Form and Zod in the browser. When `NEXT_PUBLIC_FORM_ENDPOINT` is configured, the browser posts `FormData` directly to that provider. Configure the destination email, spam protection, allowed domains, retention, and notifications in the provider dashboard.

When no endpoint is configured, submitting opens the visitor’s email application with the form values prefilled. This fallback cannot attach a resume automatically and never claims that an email was sent.

Before launch, confirm the selected provider supports file uploads if the candidate resume field remains enabled.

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

### Firebase Hosting

```bash
npm ci
cp .env.example .env.local
# Set NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_CONTACT_EMAIL, and optionally NEXT_PUBLIC_FORM_ENDPOINT.
npm run build
firebase login
firebase use --add
firebase deploy --only hosting
```

`npm run build` generates the deployable site in `out/`. The checked-in `firebase.json` publishes that directory with clean URLs and long-lived caching for fingerprinted assets.

### Vercel

1. Import the repository into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to the verified production origin.
3. Add approved integration secrets in project environment settings.
4. Run the default Next.js build.
5. Verify forms, redirects, metadata, `robots.txt`, and `sitemap.xml` on the preview deployment before promoting it.

### Other static hosting

Run `npm run build`, then publish the generated `out/` directory to any static hosting platform.

## Owner-provided information required before launch

- Verified business email, phone, address, hours, and LinkedIn URL
- Approved leadership details and images
- Real open jobs or removal of both demo postings
- Verified client testimonials
- Approved case studies and outcomes
- Final privacy policy and terms reviewed for operating jurisdictions
- Form-to-email endpoint, verified recipient, spam protection, and data-retention rules
- Canonical production domain

## Logo preview

The standalone SVG system remains in `public/brand`. `brand-preview.html` provides a lightweight brand-only reference outside the Next.js application.
