# Aeris | Urban Air Quality & Daily Routine Assistant

Aeris is a production-grade Urban Air Quality & Daily Routine Assistant engineered with **React 18**, **TypeScript (Strict Mode)**, **Vite**, **Tailwind CSS**, **Vercel Serverless Functions (`/api`)**, and **Vitest**.

Aeris operates with **zero database** and **zero user tracking**; user settings, household vulnerability profiles, and atmospheric API telemetry caches are saved directly to `localStorage` with a 30-minute time-to-live (TTL).

---

## 1. Directory Structure & Architecture

All application view and component files strictly observe single-responsibility modularization, keeping component implementations **under 140 lines of code** with reusable subcomponents and typed domain data presets:

```
├── api/
│   ├── advisor.ts             # Vercel Serverless Function (Gemini 2.5 Flash, rate limiting, CORS, input sanitization)
│   └── advisor.test.ts        # Vitest suite covering payload validation, rate-limiting (429), and mock Gemini SDK
├── src/
│   ├── components/            # Single-responsibility components (all under 140 lines)
│   │   ├── ActionPlanSection.tsx   # Filterable Today's Air Action Plan cards
│   │   ├── ActiveGroundingBanner.tsx # Live context strip for AI Advisor
│   │   ├── AIAdvisorView.tsx       # Grounded chat with active atmospheric context
│   │   ├── AirSnapshotCard.tsx     # Live AQI telemetry, WHO comparison bars, 12h ventilation SVG
│   │   ├── ChatInputBar.tsx        # Message input with validation and keyboard submit
│   │   ├── ChatMessageItem.tsx     # Message bubble component for user and advisor
│   │   ├── CitySearchForm.tsx      # Open-Meteo geocoding search input and results dropdown
│   │   ├── DailyPlanView.tsx       # Morning, Afternoon, Evening routine schedule builder
│   │   ├── DashboardView.tsx       # Primary high-level dashboard orchestrator
│   │   ├── DashboardView.test.tsx  # React Testing Library unit tests for Dashboard UI & state
│   │   ├── HabitSwapCard.tsx       # Interactive comparison card with SVG/CSS reduction meters
│   │   ├── HouseholdModal.tsx      # Location and household vulnerability modal dialog
│   │   ├── HouseholdPreferencesForm.tsx # Demographic and health sensitivity checkboxes
│   │   ├── ImpactView.tsx          # Cleaner Choices Impact Simulator with methodology disclosure
│   │   ├── IndoorGuideView.tsx     # Room-by-room sanctuary guidelines
│   │   ├── LandingHero.tsx         # Bold editorial hero with variable hover typography
│   │   ├── MetricHeroScore.tsx     # AQI score badge and meteorological metric strip
│   │   ├── Navbar.tsx              # Sticky single-row navigation with live status pill
│   │   ├── PollutantBar.tsx        # Normalized progress bars comparing against WHO targets
│   │   ├── QuickAiBar.tsx          # Starter query chip shortcuts for Gemini Advisor
│   │   ├── RoomTipCard.tsx         # Free habit vs low-cost upgrade indoor card
│   │   ├── RoutineSlotCard.tsx     # Time slot card with risk score badge and swap suggestions
│   │   └── VentilationTimeline.tsx # Custom SVG hourly particulate and dispersion chart
│   ├── context/
│   │   └── AppContext.tsx          # Global context for household profile, air telemetry, and modal state
│   ├── data/                      # Extracted static domain presets
│   │   ├── actionPlans.ts          # Action plan catalog and demographic triggers
│   │   ├── aqiTiers.ts             # US EPA AQI tier color tokens, boundaries, and descriptions
│   │   ├── habitSwaps.ts           # Baseline vs. low-emission comparative formulas & caveats
│   │   ├── roomGuides.ts           # Room-by-room free habits vs. low-cost upgrades
│   │   └── routinePresets.ts       # Routine schedule templates and AI starter prompts
│   ├── services/
│   │   ├── openMeteo.ts            # Open-Meteo Geocoding, Air Quality, and Weather API client
│   │   └── openMeteo.test.ts       # Vitest tests for Open-Meteo caching and failure states
│   ├── types/
│   │   └── index.ts                # Strict TypeScript interfaces and domain models with JSDoc
│   ├── utils/
│   │   ├── airCalculations.ts      # Pure deterministic calculation engine with JSDoc
│   │   └── airCalculations.test.ts # Vitest tests covering AQI thresholds, ventilation, and routine risk
│   ├── App.tsx                     # Main application shell with code-splitting via React.lazy
│   ├── index.css                   # Tailwind base styles and reduced-motion media query handling
│   ├── main.tsx                    # React 18 bootstrap
│   └── setupTests.ts               # Testing library setup
├── eslint.config.js                # ESLint 9 configuration with strict TypeScript and React Hooks rules
├── index.html                      # Editorial typography imports (Barlow Condensed & Plus Jakarta Sans)
├── package.json                    # Scripts for lint, typecheck, test, and build
├── tailwind.config.js              # Custom color palette tokens
├── tsconfig.json                   # Strict TypeScript compiler options
├── vite.config.ts                  # Vite build configuration
└── vitest.config.ts                # Vitest configuration with jsdom test environment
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
- **$\overline{PM_{2.5}} \le 25\ \mu g/m^3$**: *Optimal Cross-Ventilation* — Open opposing windows for full air exchange.
- **$25 < \overline{PM_{2.5}} \le 45\ \mu g/m^3$**: *Brief Air Exchange Feasible* — Limit window cracking to 15-20 minutes followed by high-speed HEPA recirculation.
- **$\overline{PM_{2.5}} > 45\ \mu g/m^3$**: *Windows Closed Recommended* — Maintain closed seals and rely on mechanical filtration.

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

## 6. Verification & Quality Commands

```bash
# Run full Vitest suite (36 passing tests)
npm test -- --run

# Run TypeScript strict type verification
npm run typecheck

# Run ESLint check
npm run lint

# Build for production
npm run build
```
