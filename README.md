# 📟 DVORA // COMMAND INTERFACE

[![Vite](https://img.shields.io/badge/Vite-6495ED?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**The official tactical command interface and operations center for DVORA UNIT.**  
This web-based HUD interface displays real-time system status, terminal coordinates, and provides a secure communications uplink. Currently deployed as a scheduled maintenance landing page (Maint Block).

---

## 🛠 Tech Stack

* **Framework:** React 18+ powered by Vite for instant builds and performance.
* **Styling:** Tailwind CSS 4.0, delivering a high-fidelity cyberpunk/tactical HUD theme (integrated grid backdrop, scanlines effect, L-bracket corner markers, and smooth CSS animations).
* **Icons:** `lucide-react` vector icon pack (Radio, Wifi, Satellite).
* **Deployment:** Fully automated CI/CD pipeline via GitHub Actions (`deploy.yml`) for building, configuring, and publishing directly to GitHub Pages with SPA routing support and custom domain mapping.

---

## 🧭 Interface Highlights

1. **Tactical HUD Aesthetics:** Immersive visual theme featuring a scanline overlay, vector grids, glowing status beacons, and sharp retro-futuristic styling.
2. **Dynamic System Clock:** Accurate real-time system clock synchronized in the client header and footer panels.
3. **Custom Vector Logo:** A uniquely crafted SVG graphic representing the cybernetic DVORA logo, complete with high-tech stencil typography.
4. **Optimized for GitHub Pages:** Comprehensive configurations including custom root domain tracking (`www.dvoraunit.com`) via a CNAME record, Jekyll processing bypass (`.nojekyll`), and standard SPA routing support (`404.html` fallback).

---

## ⏱ Mission Prep Calculator (`/prep`)

An integrated reverse-time deployment planner designed to calculate exact wake-up, prep, and departure timings working backwards from a target on-base arrival time (e.g., `07:15`).

### Key Features
* **Reverse Calculation HUD:** Instantly displays 4 key checkpoints — **Wake Up & Alarm**, **Prep Start**, **Departure**, and **Base Arrival** — including automatic previous-day (`-1 day`) handling for early-morning missions.
* **4-Phase Dynamic Stage Configurator:**
  * `PHASE_04 // ON_BASE_BUFFER`: Pre-mission checks on site (radio & comms sync, fleet vehicle inspection).
  * `PHASE_03 // TRANSIT_VECTOR`: Route duration with a strict **20-minute minimum** and quick traffic presets (`20m`–`60m`).
  * `PHASE_02 // PRE_DEPARTURE & HOME`: Personal vehicle pre-flight (`5m` default), uniform & gear loadout, and toggleable home tasks.
  * `PHASE_01 // MORNING_PROTOCOL`: Morning routine & hygiene (`5m` default).
* **Custom Stages & One-Tap Scenarios:** Add or remove custom tasks on the fly, adjust durations in 5-minute increments, or switch between **Long Break**, **Express**, and **Reset** presets.
* **Step-by-Step Reverse Timeline & Clipboard Export:** Visual chronological breakdown from alarm to mission start with one-click `[COPY_BRIEF]` export.
* **Bilingual (`EN` / `RU`) & Persistent:** Defaults to English with an instant `EN | RU` toggle in the HUD header. All settings, custom tasks, and language preferences auto-save to `localStorage`.
* **Covert Access:** Reachable directly at `/prep` (or `#/prep`), or discreetly from the main landing page by clicking `MAINT_BLOCK` or `VER_8.0.4.X_STABLE`.

---

## 🎖 Tactical Patch Requisition Terminal (`/patch`)

A serverless, zero-database ordering terminal built for fast mobile checkout (iPhone Safari) to support DVORA UNIT and local production in the North.

### Key Features
* **Tactical Media Showcase:** 4-channel optical feed (`RIG`, `ACTION`, `MACRO`, `VIDEO`) with touch-swipe and tap-to-next navigation, optical interference overlay (vignette, scan-beam, channel-switch glitch), image preloading, and a lightweight looping video (`public/patch-video.mp4`).
* **Smart Loadout & Upsell (`DUAL SET` vs `SINGLE`):**
  * Choose between a **Single** DVORA patch or a **Dual Set** (DVORA on L-Arm + matching Flag patch on R-Arm) with live per-row and per-set price breakdowns.
  * Synced 1:1 quantity by default with optional manual override for custom ratios.
* **Interactive Volume Pricing:**
  * Automatic tier discounts based on total patch count (`1–49: 18 ₪`, `50–99: 17 ₪`, `100–499: 16 ₪`, `500+: 15 ₪`).
  * Clicking any tier card immediately sets the minimum quantity needed to unlock that price (splitting evenly across both arms in `DUAL SET` mode).
* **Zero-Friction Submit & AI-Ready Manifest:**
  * 1-tap **WhatsApp** requisition with zero mandatory form fields, plus **Email** and **Copy Order** fallbacks on both desktop and mobile sticky checkout bar.
  * Every order embeds a compact machine-readable payload (`[SYS_MANIFEST: v1|ID:...|DVORA:...|FLAG:...|TOTAL:...|UNIT:...|SUM:...|CUR:ILS]`) for seamless import into future offline/AI order systems.
* **Bilingual (`EN` / `RU`) & Persistent:** Shares `EN | RU` language state with `/prep` and auto-saves order drafts to `localStorage`. Reachable at `/patch` (or `#/patch`) and via `UNIT_PATCH` in the main header.

---

## 🚀 Quick Start & Development

### Local Development

1. Install project dependencies:
   ```bash
   npm install
   ```
2. Launch the local development server:
   ```bash
   npm run dev
   ```

### Deployment to GitHub Pages (CI/CD)

Pushing changes to either the `main` or `master` branches triggers the automated GitHub workflow:
* Compiles production assets using `npm run build` into the output directory `dist/`.
* Creates a duplicate of `index.html` as `404.html` to prevent routing errors in SPA setups.
* Adds a `.nojekyll` file to allow proper loading of files starting with underscores.
* Publishes compiled assets to your GitHub Pages hosting instance, mapped directly to `www.dvoraunit.com`.

---

## 🎒 `/gear` — Gear Supply & Squad Roster

Mobile-first (`390px`) equipment tracking and fighter self-reporting module running purely on GitHub Pages without a backend:

* **Squads `SQ-01`..`SQ-07`:** Non-destructive roster sizing (`1–30` operators) with 210 globally unique tactical callsigns (`src/data/gearCallsigns.ts`).
* **Inventory Core (`src/lib/gearInventory.ts`):** Explicit `TBD` (`null`) defaults for sizes and issue status, automatic deficit & budget calculation.
* **WhatsApp Reporting (`src/lib/gearWhatsapp.ts`):** 1-tap fighter self-report and full squad summary export.
* **Persistence & Deep Links (`src/lib/gearStorage.ts`):** `localStorage` autosave + `lz-string` compressed query deep links (`/gear?sq=7&item=uniform-511&g=...`).
* **Localization (`src/i18n/gearUi.ts`):** EN / RU UI switch with RTL (`dir`) layout readiness.
* **Tests:** `npm test` (`vitest run`).

---

## 🤝 `/supporters` — Supporters & Active Requests

Transparent donor ledger synchronized with `/gear` via `FIXED_GEAR_STATUS` (`src/lib/supportersSync.ts`):

* **Top 3 & All Supporters:** Dynamic totals in `₪` calculated from issued gear (`unitPrice × issued operators`) plus direct cash contributions (`cashContributionIls`).
* **High Priority (`HighPrioritySection.tsx`):** Supporter-friendly amber-accented zone placed directly after Top 3, configured via `HIGH_PRIORITY_ITEMS` in `src/data/supportersMock.ts` (human-readable EN/RU labels + optional `squads` filter). Aggregates duplicate `'MISSING'` requests with `×N` badges, category tags, compact squad summary, store links, and 1-tap WhatsApp sponsorship priced per unit (`₪/ea`).
* **Active Requests (`ActiveRequestsSection.tsx`):** Live list of unfulfilled `'MISSING'` gear requests from operators (`SQ-07 #05`, `SQ-07 #07`, `SQ-07 #10`, `SQ-02 #01`, etc.) with store links and 1-tap WhatsApp sponsorship (single item or full kit).
* **Supporter Drill-down (`/supporters?id=...`):** Shows funded equipment and the exact operators who received it.

### AI Quota Usage Log (`/gear`, `/supporters`, `ACTIVE REQUESTS`, `/` ONLINE)
* **Total Weekly Quota Used (Gemini Models):** **~21%** (`96% → 75%` remaining) across the entire `/gear` + `/supporters` + `ACTIVE REQUESTS` + `/` ONLINE release (`Hydrogen Low/Medium` + `Neon Low/Medium`).
* **Stage 1–3 (`/gear` + Supabase Quick Claim):** ~4% weekly (`96% → 92%`).
* **Supporters, Active Requests & Home ONLINE (`/` + EN/RU):** ~17% weekly (`92% → 75%`, current 5h pool `81% left`).

---

## 📊 Analytics (GA4)

* **Measurement ID:** `G-W7Q62FP29M` (embedded in `index.html`, project config in `.ga.json`).
* **CLI reports** (via global `ga4` CLI):
  ```bash
  ga4 report              # last 7 days
  ga4 report --days 30    # last 30 days
  ga4 report --realtime   # live active users
  ```

---

*Secure Uplink Stable. For Authorized Use Only.*
