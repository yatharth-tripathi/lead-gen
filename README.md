# ProtoLaunch — AI-Powered MVP Client Acquisition Platform

A complete lead generation and client acquisition system for an AI-powered MVP development agency. Built with Next.js 16, Tailwind CSS 4, and Framer Motion.

**Live dev server:** `npm run dev` → http://localhost:3000

---

## What This Project Includes

### 1. Landing Page (10 Sections)
Premium dark-themed landing page designed to convert startup founders into leads.

| Section | File | Purpose |
|---------|------|---------|
| Navbar | `src/components/landing/Navbar.tsx` | Fixed nav with scroll-aware blur, mobile menu |
| Hero | `src/components/landing/Hero.tsx` | "Your app idea, built overnight" — main CTA + dashboard preview |
| Social Proof | `src/components/landing/SocialProof.tsx` | Stats (150+ prototypes, 42% conversion) + testimonials |
| How It Works | `src/components/landing/HowItWorks.tsx` | 4-step process with animated cards |
| Showcase | `src/components/landing/Showcase.tsx` | 3 industry prototype examples (SaaS, E-commerce, Marketplace) |
| Comparison | `src/components/landing/Comparison.tsx` | AI prototype vs production — transparency table |
| Pricing | `src/components/landing/Pricing.tsx` | 3 tiers: Launchpad ($15K-$40K), Growth ($40K-$120K), Scale ($120K-$300K+) |
| FAQ | `src/components/landing/FAQ.tsx` | 8 accordion items with animated expand/collapse |
| Lead Form | `src/components/landing/LeadForm.tsx` | Full intake form — name, email, company, idea, budget, timeline |
| Footer | `src/components/landing/Footer.tsx` | Links, branding, legal |

### 2. API Routes (5 Endpoints)

| Endpoint | Method | File | Purpose |
|----------|--------|------|---------|
| `/api/leads` | POST | `src/app/api/leads/route.ts` | Create new lead from form submission |
| `/api/leads` | GET | `src/app/api/leads/route.ts` | List all leads |
| `/api/leads/[id]` | GET/PATCH | `src/app/api/leads/[id]/route.ts` | Get or update a single lead |
| `/api/prototype/[id]` | GET | `src/app/api/prototype/[id]/route.ts` | Fetch prototype data (with 7-day expiry) |
| `/api/webhook/n8n` | POST | `src/app/api/webhook/n8n/route.ts` | Receive n8n workflow updates (status, URLs, notes) |
| `/api/analytics` | GET | `src/app/api/analytics/route.ts` | Aggregated KPIs, conversion rates, trends |

### 3. CRM Dashboard (3 Pages)

| Page | Route | File | Features |
|------|-------|------|----------|
| Overview | `/dashboard` | `src/app/dashboard/page.tsx` | 6 KPI cards, pipeline kanban board, activity feed |
| Leads | `/dashboard/leads` | `src/app/dashboard/leads/page.tsx` | Searchable/filterable leads table, detail modal, pagination |
| Analytics | `/dashboard/analytics` | `src/app/dashboard/analytics/page.tsx` | Conversion funnel, monthly metrics, industry breakdown charts |

### 4. n8n Workflow Configurations (4 Workflows)

| Workflow | File | Nodes | Purpose |
|----------|------|-------|---------|
| Lead Intake | `n8n-workflows/01-lead-intake-workflow.json` | 10 | Webhook → Validate → Enrich → Slack + Email + Sheets |
| Prototype Generation | `n8n-workflows/02-prototype-generation-workflow.json` | 14 | Trigger → AI Brief → AI Code → Deploy to Vercel → Notify |
| Follow-Up Sequence | `n8n-workflows/03-follow-up-sequence-workflow.json` | 12 | Schedule → Filter leads → Day 2/5/7 emails → Update |
| Crunchbase Prospecting | `n8n-workflows/04-crunchbase-prospecting-workflow.json` | 12 | Weekly → API search → AI score → Filter → Add to pipeline |

### 5. Sales Collateral (12 Files)

| File | Purpose |
|------|---------|
| `sales-collateral/email-sequences/01-initial-outreach.md` | 3 cold email variants |
| `sales-collateral/email-sequences/02-prototype-delivery.md` | Delivery email with links |
| `sales-collateral/email-sequences/03-follow-up-day2.md` | Day 2 check-in |
| `sales-collateral/email-sequences/04-follow-up-day5.md` | Day 5 value-add |
| `sales-collateral/email-sequences/05-follow-up-day7-final.md` | Day 7 urgency/expiry |
| `sales-collateral/linkedin-scripts/connection-request.md` | 5 LinkedIn connection templates |
| `sales-collateral/linkedin-scripts/follow-up-messages.md` | 3-message DM sequence |
| `sales-collateral/discovery-call-script.md` | 35-min 5-phase call script |
| `sales-collateral/proposal-template.md` | 10-section proposal with 3 tiers |
| `sales-collateral/comparison-document.md` | AI vs Production across 9 dimensions |
| `sales-collateral/objection-handling-guide.md` | 9 common objection handlers |
| `sales-collateral/referral-program.md` | 10% referral partner program |

### 6. Industry Prototype Templates (15 Components)

**Shared:**
- `src/templates/shared/PrototypeBanner.tsx` — Sticky "AI-Generated Concept Preview" banner
- `src/templates/shared/PrototypeWatermark.tsx` — Diagonal watermark overlay
- `src/templates/shared/ExpiryOverlay.tsx` — Full-screen modal when prototype expires

**SaaS (4 screens):**
- `src/templates/saas/DashboardTemplate.tsx` — KPI cards, charts, activity feed
- `src/templates/saas/UsersTemplate.tsx` — User management table
- `src/templates/saas/AnalyticsTemplate.tsx` — Metrics and feature usage
- `src/templates/saas/SettingsTemplate.tsx` — 5-tab settings panel

**E-Commerce (4 screens):**
- `src/templates/ecommerce/HomepageTemplate.tsx` — Hero, product grid, categories
- `src/templates/ecommerce/ProductTemplate.tsx` — Gallery, variants, reviews
- `src/templates/ecommerce/CartTemplate.tsx` — Cart items, promo code, summary
- `src/templates/ecommerce/CheckoutTemplate.tsx` — 3-step checkout flow

**Marketplace (4 screens):**
- `src/templates/marketplace/BrowseTemplate.tsx` — Search, filters, listing grid
- `src/templates/marketplace/ListingTemplate.tsx` — Detail page with seller info
- `src/templates/marketplace/SellerDashboardTemplate.tsx` — Earnings, orders, listings
- `src/templates/marketplace/MessagesTemplate.tsx` — Chat interface

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 16.1.6 | App Router, API routes, SSR |
| React | 19.2.4 | UI framework |
| TypeScript | 5.9.3 | Type safety |
| Tailwind CSS | 4.1.18 | Utility-first styling |
| Framer Motion | 12.34.0 | Scroll animations, transitions |
| Lucide React | 0.563.0 | Icon library |
| Plus Jakarta Sans | — | Primary typeface (via next/font) |

## Design System

- **Background:** Deep space black `#030014`
- **Font:** Plus Jakarta Sans (300–800 weights)
- **Accent gradient:** Blue → Violet → Purple
- **Cards:** Glass morphism (`backdrop-blur`, `bg-white/[0.03]`, `border-white/[0.06]`)
- **Animations:** Framer Motion `whileInView` with staggered children
- **Effects:** Radial gradient backgrounds, subtle glow, noise texture overlay

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Seed demo lead data
npx tsx scripts/seed-demo-data.ts
```

## Project Structure

```
├── n8n-workflows/          # 4 automation workflow JSONs + README
├── sales-collateral/       # 12 outreach/sales documents
├── scripts/                # Seed data script
├── src/
│   ├── app/
│   │   ├── api/            # 5 REST API routes
│   │   ├── dashboard/      # 3 CRM dashboard pages + layout
│   │   ├── preview/[id]/   # Prototype delivery page
│   │   ├── globals.css     # Design system + animations
│   │   ├── layout.tsx      # Root layout with font loading
│   │   └── page.tsx        # Landing page (imports all 10 sections)
│   ├── components/landing/ # 10 landing page components
│   └── templates/          # 15 industry prototype templates
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── vercel.json
```

## Environment Variables

Copy `.env.example` and fill in your keys:

```bash
cp .env.example .env.local
```

Required for full functionality: n8n webhook URLs, OpenAI API key, Vercel token, SendGrid API key, Slack webhook, Crunchbase API key.

---

## File Count Summary

| Category | Files | Lines |
|----------|-------|-------|
| Landing page components | 10 | ~2,400 |
| API routes | 5 | ~450 |
| Dashboard pages | 4 | ~1,800 |
| Prototype templates | 15 | ~4,200 |
| n8n workflows | 5 | ~2,800 |
| Sales collateral | 12 | ~2,500 |
| Config & infrastructure | 7 | ~200 |
| **Total** | **64** | **~15,200** |
