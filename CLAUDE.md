# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Use pnpm (pinned through `packageManager`), not npm, yarn or bun.

- `pnpm dev`: dev server on http://localhost:3000
- `pnpm build` / `pnpm start`: production build / serve it
- `pnpm lint`: ESLint; `pnpm lint src/components/WaitlistForm.tsx` for one file. Warnings from `.github/modernize/` are tooling, not app code.
- `pnpm exec tsc --noEmit`: type-check (there is no script for it)

No test framework is configured.

## Architecture

A single-page "coming soon" site for AutoDrive Labs: Next.js 16 App Router, React 19, Tailwind CSS 4. `src/app/page.tsx` is a server component that lays out two columns: brand, hero copy and `WaitlistForm` on the left, `PhoneShowcase` on the right. `WaitlistForm` is the only client component. `@/*` maps to `src/*`.

### Waitlist flow

`WaitlistForm` posts `{ email }` to `src/app/api/waitlist/route.ts`, which replies with `{ message }` or `{ error }`; the form shows that text to the user as is.

- **Signups are not stored.** The route validates the email and returns success, but nothing is saved or sent.
- The email regex and its error message are duplicated in the form and the route. Change both together.

### Next.js config

`cacheComponents` and `partialPrefetching` are on in `next.config.ts`. Data fetching is therefore dynamic by default, and caching is opt-in with `use cache` and `cacheLife`. The route segment exports `dynamic`, `dynamicParams`, `revalidate`, `fetchCache` and `runtime` are not supported.

### Styling

- Tailwind runs through the `@tailwindcss/turbopack` loader rule in `next.config.ts`. There is no PostCSS config and no `tailwind.config`; theme tokens live in the `@theme inline` block of `src/app/globals.css`.
- Fonts are wired in three steps: `next/font` in `layout.tsx` sets `--font-inter` and `--font-jakarta`, and `globals.css` maps them to `--font-sans` and `--font-display`. Headings apply the display font with an inline `fontFamily: "var(--font-display)"`.
- `globals.css` also holds the custom effect classes used by the components (`glass-floating-card`, `titanium-bezel`, `luxury-pill-shell`, `notify-gradient-btn`) and the float/wave animations, which are disabled under `prefers-reduced-motion`. Add new animations to that rule.

### Desktop layout does not scroll

From 1024px up, `html` and `body` are `overflow: hidden` and the page is fixed at `h-dvh`, so anything taller than the viewport is cut off. The phone mockup has fixed pixel dimensions and absolutely positioned cards; it fits only because `.phone-stage-scale` shrinks it at set width and height breakpoints. After changing content height, check short desktop viewports (the breakpoints are 860, 760 and 670px high) as well as mobile, where the page scrolls normally.
