<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# FixMate — Permanent Project Rules

## 1. Design source of truth

`FixMate Dark Premium.pdf` (project root) is the visual authority for every screen.

- Read/inspect the PDF before any UI work.
- Compare the implementation with the matching PDF page.
- If the PDF is missing or unreadable, ask the user for it. Never guess the design.

### PDF page map

| PDF page | Screen |
|---|---|
| 1–3 | Homepage |
| 4 | Services listing |
| 5 | Service card close-up |
| 6–7 | Service details |
| 8–9 | About |
| 10 | Sign in / create account (split-screen auth) |
| 11 | Customer dashboard |
| 12 | Technician dashboard |
| 13 | Admin dashboard |
| 14 | Customer bookings |
| 15 | Payment history |
| 16 | Profile |

## 2. Design system — Dark Premium

| Token | Value | Tailwind class |
|---|---|---|
| Primary background | `#090F1D` | `bg-navy-950` |
| Secondary / card background | `#151D2E` | `bg-surface` |
| Primary accent | `#6366F1` | `bg-brand` / `text-brand` |
| Secondary accent | `#A5B4FC` | `text-brand-soft` |
| Primary text | `#F8FAFC` | `text-ink` |
| Secondary text | `#94A3B8` | `text-muted` |
| Border | `#293449` | `border-line` |
| Success | `#22C55E` | `text-success` |
| Warning | `#F59E0B` | `text-warning` |
| Error | `#EF4444` | `text-danger` |

- Use the existing Tailwind tokens from `src/app/globals.css`; avoid new colors.
- Reuse the existing visual language: `rounded-2xl` cards, `border border-line`, `bg-surface`, consistent spacing and status badges.
- Keep the same fonts (Geist), border radii, spacing and button styles across all screens.

## 3. Scope — frontend first

Do not implement backend features yet: Express.js, MongoDB, Better Auth, JWT, Stripe, database operations or real API integration. Use mock data and frontend-only interactions.

## 4. Components and file organization

- Reuse existing components before creating new ones:
  - `src/components/layout/site-header.tsx`, `site-footer.tsx`
  - `src/components/ui/button.tsx`, `avatar.tsx`, `icons.tsx`, `logo.tsx`, `section-label.tsx`, `stars.tsx`
- Do not create duplicate components (for example a new `Button.tsx` beside `button.tsx`; Windows treats those names as the same file).
- Use icons from `src/components/ui/icons.tsx`. Do not add another icon package.
- Existing files use kebab-case. Keep new files consistent unless the user explicitly approves a rename of working files.
- Follow the existing App Router structure in `src/app`.

## 5. Coding rules (beginner-friendly)

- Use TypeScript with clear types; avoid `any`.
- Keep components and functions small and readable; prefer simple props.
- Use `"use client"` only when hooks or browser interactivity are needed.
- Add short comments only where the logic is not obvious.
- Next.js 16: `params` and `searchParams` are Promises. Use the generated `PageProps<"/route">` helper and `await params`. Read the guides in `node_modules/next/dist/docs/` before using unfamiliar APIs.
- Do not install packages, rename files or refactor the architecture without the user's approval.

## 6. Before every UI task

1. Identify the matching PDF page.
2. Inspect the existing implementation and reuse working components.
3. Implement only the requested screen.
4. Verify responsive behavior.
5. Run `npx tsc --noEmit`, `npm run lint` and `npm run build`.
6. Report changed files and any remaining issues.

## 7. Current status

- Done: Homepage, Services listing (`/services`).
- Placeholder: Service details (`/services/[id]`).
- Not started: About, auth, customer/technician/admin dashboards, bookings, payments, profile.
- Auth buttons currently link to `/login` and `/register`, but those routes do not exist yet.

## 8. Pending decisions

- Auth URLs: keep `/login` + `/register`, or switch to `/auth/sign-in` + `/auth/sign-up`.
- Whether to rename existing kebab-case components to PascalCase.
