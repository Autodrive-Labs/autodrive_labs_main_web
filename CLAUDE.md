# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Use pnpm (pinned through `packageManager`), not npm, yarn or bun.

- `pnpm dev`: dev server on http://localhost:3000
- `pnpm build`: production build. `pnpm start` warns that it does not work with `output: "standalone"`; to run what production runs, use the Docker image below.
- `docker build -t autodrive-web .` then `docker run --rm -p 3000:3000 autodrive-web`: build and serve the production image
- `pnpm lint`: ESLint; `pnpm lint src/components/WaitlistForm.tsx` for one file. Warnings from `.github/modernize/` are tooling, not app code.
- `pnpm exec tsc --noEmit`: type-check (there is no script for it)

No test framework is configured.

## Architecture

A single-page "coming soon" site for AutoDrive Labs: Next.js 16 App Router, React 19, Tailwind CSS 4. `src/app/page.tsx` is a server component that lays out two columns: brand, hero copy and `WaitlistForm` on the left, `PhoneShowcase` on the right. The client components are `WaitlistForm`, `AutopilotStage` (wraps the page), `AutopilotHeadline` and `CursorEffects`; the rest stays on the server and is passed to the stage as children. `@/*` maps to `src/*`.

### Waitlist flow

`WaitlistForm` posts `{ email }` to `src/app/api/waitlist/route.ts`, which replies with `{ message }` or `{ error }`; the form shows that text to the user as is.

- Signups go to a Google Sheet: the route calls `src/lib/waitlist-sheet.ts`, which posts to an Apps Script web app. Its source is `scripts/waitlist-sheet.gs`, but it runs in Google, so changes there must be pasted in and redeployed by hand.
- Needs `WAITLIST_SHEET_URL` and `WAITLIST_SHEET_SECRET` at runtime (see `.env.example`; setup is in the README). Without them, or if the sheet does not confirm the save, the route logs the reason and returns 502. Never return success for an unsaved signup.
- The email regex and its error message are duplicated in the form and the route. Change both together.

### Autopilot switch

The slider in the headline turns the whole page on and off. `AutopilotStage` holds the state, sets `data-autopilot` on the page root and owns the GSAP timeline; `AutopilotHeadline` handles click, drag (GSAP `Draggable`), keyboard and the one-time automatic start.

- CSS in `globals.css` defines both looks through three variables from 0 to 1: `--p` (knob), `--lit` (headline) and `--awake` (phone). GSAP only animates those variables and the letter flip. Change how a state looks in CSS, not in the timeline.
- To make a phone element wake with the switch, give it `data-wake="0"` to `"3"` (Call, Qualify, Sync, Review).
- Looping CSS animations must also be added to the rule that pauses them while off.
- With reduced motion there is no timeline, and the state changes instantly.

### Cursor effects

`CursorEffects` draws the ring, grid light and ripple, and drives the magnetic button and the phone tilt. It only runs with a mouse and without reduced motion, and the tilt stops while autopilot is off.

- Elements opt in with `data-cursor`: `wrap` (ring outlines it), `magnet` (also pulls it; one element only) or `hide`.
- Tilt comes from `--tx` and `--ty` on `.phone-tilt`; each card also shifts by its own `--depth` through the `translate` property, because `transform` belongs to the float animation.
- Do not put a CSS transition on `transform` for a `magnet` element; it fights GSAP.

### Next.js config

`cacheComponents` and `partialPrefetching` are on in `next.config.ts`. Data fetching is therefore dynamic by default, and caching is opt-in with `use cache` and `cacheLife`. The route segment exports `dynamic`, `dynamicParams`, `revalidate`, `fetchCache` and `runtime` are not supported.

### Styling

- Tailwind runs through the `@tailwindcss/turbopack` loader rule in `next.config.ts`. There is no PostCSS config and no `tailwind.config`; theme tokens live in the `@theme inline` block of `src/app/globals.css`.
- Fonts are wired in three steps: `next/font` in `layout.tsx` sets `--font-inter` and `--font-jakarta`, and `globals.css` maps them to `--font-sans` and `--font-display`. Headings apply the display font with an inline `fontFamily: "var(--font-display)"`.
- `globals.css` also holds the custom effect classes used by the components (`glass-floating-card`, `titanium-bezel`, `luxury-pill-shell`, `notify-gradient-btn`) and the showcase animations. Each animated class is listed by name in the `prefers-reduced-motion` rule at the end of the file; add new ones there.
- Showcase cards run two animations at once: the entrance uses `translate`/`opacity` and the idle float uses `transform`. Keep them on separate properties or one overrides the other. Cards set their entrance timing with an inline `--enter-delay`.

### Responsive layout

- **Below 1024px** the columns stack and the page scrolls.
- **From 1024px wide and 640px high** (the `locked:` variant in `globals.css`) `html` and `body` are `overflow: hidden` and the page is fixed at `h-dvh`, so anything taller is cut off. Shorter desktop windows keep two columns but scroll.
- **Big monitors** enlarge everything through `--ui` (steps at 1800, 2400 and 3600px wide), applied by `.ui-scale` and `.phone-stage-scale`. Measure elements there with `getBoundingClientRect()`, because `offsetWidth` ignores the scale.
- The phone mockup has fixed pixel sizes and only fits because `.phone-stage-scale` sets `--stage` per breakpoint.

After changing content height, check 1024x640, 1280x720, a 320px phone, a phone held sideways and 2560x1440.

## Deployment

**Every push to `main` deploys to production.** `.github/workflows/main.yml` has no lint step, so run `pnpm lint` before pushing; the only gate is `pnpm build` (which also type-checks) inside the Docker build.

The workflow builds the `Dockerfile`, pushes the image to ECR tagged with the commit SHA, then uses SSM to run `/opt/autodrive_labs_web/deploy.sh <image>` on an EC2 instance. That script lives on the server, not in this repo. AWS access is through OIDC, and the settings are GitHub variables (`AWS_ROLE_ARN`, `AWS_REGION`, `AWS_ECR_REPOSITORY`, `EC2_INSTANCE_ID`), not secrets.

- The image runs the standalone server (`node server.js`), so `output: "standalone"` in `next.config.ts` is required. The Dockerfile copies `.next/static` and `public` in separately because the standalone output leaves them out.
- The build needs internet access because `next/font` downloads the Google Fonts.
- `.env*` files are excluded from the Docker build, and the workflow passes no environment variables to the build or the container. The waitlist variables must therefore be passed to the container by the server's `deploy.sh`.
