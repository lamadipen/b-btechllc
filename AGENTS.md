# B&BTech Website Development Standards

## Architecture

- Use Next.js App Router and Server Components by default.
- Add `"use client"` only for interaction, browser APIs, or client-side form state.
- Keep owner-editable business copy in JSON files under `src/content`; use thin TypeScript wrappers only for types and computed values.
- Preserve static export compatibility. Do not add API routes, server actions, middleware, or runtime server dependencies.
- Forms may post only to the approved `NEXT_PUBLIC_FORM_ENDPOINT`; never embed provider secret keys in browser code.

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
