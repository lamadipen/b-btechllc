# B&BTech Website Development Standards

## Architecture

- Use Next.js App Router and Server Components by default.
- Add `"use client"` only for interaction, browser APIs, or client-side form state.
- Keep business copy in `src/content`; do not scatter owner-editable facts across components.
- Keep secrets and privileged integrations server-only.
- Use the adapter boundary in `src/lib/integrations` for form persistence and resume storage.

## Product and content

- Never invent client names, testimonials, awards, certifications, performance statistics, company history, or job openings.
- Mark demonstrations and placeholders visibly in both content and UI.
- Keep staffing and software-development visitor paths equally clear.
- Maintain WCAG 2.2 AA fundamentals: semantics, labels, focus states, contrast, and keyboard operation.

## Code quality

- TypeScript strict mode is required.
- Prefer small reusable components and typed content models.
- Run `npm run format`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before handoff.
- Add Playwright coverage for important navigation, filtering, and form journeys.
