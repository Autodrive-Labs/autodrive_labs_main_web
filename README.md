# AutoDrive Labs — Coming Soon Website

> **Your Business, On Autopilot.**  
> *Intelligence. Autonomy. Efficiency.*

Official Coming Soon landing page for **AutoDrive Labs** — an AI automation agency and agentic AI development company engineering intelligent systems, autonomous workflows, and custom AI agents that eliminate repetitive manual operations.

---

## Overview

AutoDrive Labs builds intelligent systems that understand business requirements, make bounded decisions, interact with business applications, and execute workflows reliably. Rather than building generic chatbots, our architecture combines **deterministic workflows** for predictable operations with **AI agents** for reasoning, language understanding, and decision-making.

### Core Services (Initial Rollout)

1. **AI Social Media Automation**
   - AI-powered content ideation, captioning, and hashtag generation
   - AI image and video generation
   - Multi-platform scheduling, automatic publishing, and engagement analytics
   - *Target Industries:* Restaurants, real estate agencies, salons, e-commerce brands, and marketing agencies

2. **AI Caller / AI Salesperson**
   - Natural voice inbound and outbound calling with customized sales behavior
   - Company knowledge Q&A, requirement discovery, and lead qualification
   - Automated appointment scheduling, CRM updates, and follow-ups
   - *Target Industries:* Real estate agencies, educational institutes, consultancies, and sales teams

3. **Google Review Automation**
   - Business-specific QR codes linking directly to the merchant's Google review page
   - Review activity tracking and AI-powered customer feedback analysis
   - *Compliance First:* Strictly voluntary, honest reviews — zero fake reviews, incentives, or review gating

---

## Landing Page Features

- **Editorial Luxury Split Layout:** Viewport-locked desktop experience (`100dvh` with no vertical scroll) and responsive mobile stacking, framed by subtle architectural hairlines and ambient studio lighting.
- **Brand Identity & Logo Lockup:** Inline geometric `AD` circuit monogram SVG paired with the `AutoDrive Labs` typographic lockup.
- **Brushed-Titanium Device & Floating Glass Preview:** Flagship smartphone frame showcasing the **AutoDrive Agent Engine** with five frosted glass floating cards:
  - **AI Agent Decision: Bounded**
  - **AI Caller Live Transcript** (animated audio waveform, live dialogue, and `CRM Updated • Lead Qualified` status)
  - **CRM Sync** (HubSpot & Salesforce connection status, area sparkline, and activity feed)
  - **Workflow Execution & Content Schedule** (`1.2s` latency and scheduled task status)
  - **QR Scan Count** (Google Review Automation QR widget, scan metrics, progress bar, and redirect indicator)
- **Waitlist Capture:** Luxury pill-style business email input with **Notify Me** CTA, client-side validation, and a Next.js Route Handler (`POST /api/waitlist`).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** `Plus Jakarta Sans` & `Inter` via `next/font/google`

---

## Project Structure

```text
autodrivelabs_main_web/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── waitlist/
│   │   │       └── route.ts       # Waitlist POST endpoint
│   │   ├── favicon.ico            # Custom AD monogram ICO favicon
│   │   ├── icon.svg               # Vector AD circuit monogram app icon
│   │   ├── globals.css            # Theme tokens, glassmorphism, titanium bezel, animations
│   │   ├── layout.tsx             # Root layout, fonts, and metadata
│   │   └── page.tsx               # Main Coming Soon split landing page
│   └── components/
│       ├── BrandLogo.tsx          # Custom AD circuit monogram SVG + brand lockup
│       ├── PhoneShowcase.tsx      # Titanium device mockup + floating glass cards
│       └── WaitlistForm.tsx       # Business email waitlist pill form
├── next.config.ts
├── package.json
└── README.md
```

---

## Getting Started

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Waitlist setup

Signups are saved to a Google Sheet through a small Apps Script.

1. Create a Google Sheet, then open **Extensions > Apps Script**.
2. Replace the code there with [`scripts/waitlist-sheet.gs`](scripts/waitlist-sheet.gs) and save.
3. In **Project Settings > Script properties**, add `WAITLIST_SECRET` with a long random value.
4. Choose **Deploy > New deployment > Web app**. Set *Execute as* to **Me** and *Who has access* to **Anyone**, then deploy and approve access.
5. Copy `.env.example` to `.env.local`. Set `WAITLIST_SHEET_URL` to the web app URL (it ends in `/exec`) and `WAITLIST_SHEET_SECRET` to the same secret.

The script adds a `Waitlist` tab on the first signup and skips emails already listed.

In production, the container needs the same two variables at runtime, for example with `docker run --env-file`. Without them the form shows an error instead of accepting the signup.

### Production Build

```bash
pnpm run lint
pnpm run build
pnpm run start
```
