# Aeris | Urban Air Quality & Daily Routine Assistant

Aeris is a production-grade Urban Air Quality & Daily Routine Assistant built with **React 18**, **TypeScript (Strict Mode)**, **Vite**, **Tailwind CSS**, **Vercel Serverless Functions (`/api`)**, and **Vitest**.

Aeris operates with **zero database** and **zero user tracking**; user settings, household profiles, and atmospheric API telemetry caches are saved directly to `localStorage` with a 30-minute time-to-live (TTL).

---

## 1. Architectural Architecture & Directory Structure

```
├── api/
│   └── advisor.ts             # Vercel Serverless Function (Gemini 2.5 Flash, rate-limiting, CORS, input sanitization)
├── src/
│   ├── components/            # Modular UI components (<150 lines each)
│   │   ├── AIAdvisorView.tsx  # Grounded chat with active live atmospheric context
│   │   ├── ActionPlanSection.tsx # Filterable Today's Air Action Plan cards
│   │   ├── AirSnapshotCard.tsx   # Live AQI score, pollutant progress bars, 12h ventilation SVG
│   │   ├── DailyPlanView.tsx     # Morning/Afternoon/Evening routine risk evaluator
│   │   ├── DashboardView.tsx     # Unified app overview
│   │   ├── HouseholdModal.tsx    # Location search & household sensitivity dialog
│   │   ├── ImpactView.tsx        # Cleaner Choices Impact Simulator with methodology disclosure
│   │   ├── IndoorGuideView.tsx   # Room-by-room sanctuary protocols
│   │   ├── LandingHero.tsx       # Bold editorial hero with variable hover typography
│   │   ├── Navbar.tsx            # Sticky single-row navigation with live status pill
│   │   └── QuickAiBar.tsx        # Fast-starter chip questions for Gemini Advisor
│   ├── context/
│   │   └── AppContext.tsx        # Global state for profile, air telemetry, and views
│   ├── services/
│   │   ├── openMeteo.ts          # Open-Meteo Geocoding, Air Quality, & Weather API client
│   │   └── openMeteo.test.ts     # Vitest unit test suite for Open-Meteo caching and failure states
│   ├── types/
│   │   └── index.ts              # Strict TypeScript interfaces and domain models
│   ├── utils/
│   │   ├── airCalculations.ts    # Deterministic pure calculation engine
│   │   └── airCalculations.test.ts # Vitest unit tests for calculations, tiers, and edge cases
│   ├── App.tsx                   # Main app shell with lazy-loading & code-splitting
│   ├── index.css                 # Warm alabaster palette & accessible typography styles
│   └── main.tsx                  # React 18 bootstrap
├── index.html                    # Barlow Condensed & Plus Jakarta Sans typography
├── package.json
├── tailwind.config.js            # Editorial design tokens
├── tsconfig.json                 # TypeScript strict mode
├── vite.config.ts
└── vitest.config.ts              # Vitest runner configuration
```

---

## 2. Visual Design & Editorial Palette

Aeris adheres to a warm, editorial design aesthetic:
- **Canvas**: Warm Alabaster (`#F7F9F7`)
- **Card Background**: Crisp Pure White (`#FFFFFF`) with 1px border (`#DCE5E0`)
- **Primary Brand**: Deep Botanical Forest Green (`#165B49`)
- **Positive Badges**: Soft Sage-Mint (`#E3F1EC`)
- **Moderate Warnings**: Warm Amber (`#D97706` / `#FEF3C7`)
- **Severe Alerts**: Muted Terracotta (`#DC2626` / `#FEE2E2`)
- **Display Typography**: **Barlow Condensed** (Weights 300, 700, 800) for headlines
- **Body & Metrics**: **Plus Jakarta Sans** (Weights 400, 500, 600, 700) with `tabular-nums`

---

## 3. Deterministic Calculation Engine & Impact Formulas

### A. US EPA Air Quality Index (AQI) Tiers
- **0 - 50**: Good (`#165B49`)
- **51 - 100**: Moderate (`#D97706`)
- **101 - 150**: Unhealthy for Sensitive Groups (`#EA580C`)
- **151 - 200**: Unhealthy (`#DC2626`)
- **201 - 300**: Very Unhealthy (`#7F1D1D`)
- **301+**: Hazardous (`#4C0519`)

### B. Optimal 2-Hour Ventilation Window Algorithm
Scans the next 12 hours of hourly $PM_{2.5}$ ($\mu g/m^3$) and wind speed $v_{wind}$ ($km/h$):
$$\text{Penalty} = \overline{PM_{2.5}} - (0.8 \times \overline{v_{wind}})$$
- **$\overline{PM_{2.5}} \le 25\ \mu g/m^3$**: *Optimal Cross-Ventilation* — Open opposing windows.
- **$25 < \overline{PM_{2.5}} \le 45\ \mu g/m^3$**: *Brief Air Exchange Feasible* — Limit window opening to 15-20 min followed by high-speed air purifier recirculation.
- **$\overline{PM_{2.5}} > 45\ \mu g/m^3$**: *Windows Closed Recommended* — Keep windows sealed and operate mechanical HEPA filters.

### C. Cleaner Choices Impact Simulator Formula
- **Transit Commute**: Replaces single-occupancy gasoline car ($160\text{g CO}_2/\text{km}$ over $15\text{km}$ roundtrip) with grid-powered mass transit, yielding **82% inhaled particulate reduction** and **$68\text{kg CO}_2$ monthly reduction**.
- **Aromatics / Scent**: Replacing 2 daily incense sticks with ultrasonic diffusion reduces indoor $PM_{2.5}$ emissions by **94%**.
- **Cleaning**: Damp microfiber wiping vs. dry broom sweeping avoids up to **78%** of toxic dust resuspension.
- **Vehicle Idling**: Immediate engine cutoff during waiting periods saves **$21\text{kg CO}_2/\text{month}$** and eliminates roadside exhaust plumes at child breathing height.

---

## 4. Security & Serverless Architecture

- **No Client API Keys**: `GEMINI_API_KEY` is strictly managed inside the serverless function `api/advisor.ts` and never exposed to client-side bundles.
- **Payload Sanitization**: Strict JSON structure verification, string length ceilings ($<500$ chars), numeric validation for AQI/PM2.5.
- **Rate Limiting**: Built-in in-memory sliding window rate limiter (10 requests per minute per IP) responding with HTTP 429.
- **CORS Protection**: Enforced pre-flight and cross-origin security headers.

---

## 5. Accessibility (WCAG 2.1 AA)

- Semantic HTML landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- Dynamic live updates declared with `aria-live="polite"` and `role="status"`.
- Keyboard navigation with explicit `:focus-visible` styling (`outline: 2px solid #165B49`).
- User preference respect: `@media (prefers-reduced-motion: reduce)` dampens animations.
- Icon-only buttons possess explicit descriptive `aria-label` attributes.

---

## 6. Development & Testing Commands

```bash
# Run development server
npm run dev

# Run Vitest unit tests
npm test

# Build for production
npm run build
```
