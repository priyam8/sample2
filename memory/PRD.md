# VOLT/COMMERCE — Ecommerce Admin Dashboard PRD

## Original Problem Statement
Generate a modern, polished, and clean admin dashboard UI for a generic business (ecommerce focus). Focus entirely on the visual aesthetics, layout, and a cool UX. Frontend-only, no backend logic. Dark mode with a distinctive accent color, realistic ecommerce mock data.

## Architecture
- React 19 + React Router 7 (SPA, no backend)
- Tailwind CSS + Shadcn UI components (heavily customized)
- Recharts for charts
- Sonner for toast notifications
- All data mocked in `/app/frontend/src/lib/mockData.js`

## Design System
- **Theme:** Dark only (zinc-950 base)
- **Accent:** Volt Lime `#CCFF00` (distinctive, electric)
- **Typography:** Cabinet Grotesk (display) + IBM Plex Sans (body) + JetBrains Mono (numeric)
- **Layout:** Fixed 256px sidebar + sticky header + max-width 1600px content area

## User Personas
- **Store owner / operator** (Elena Markov) viewing day-to-day ecommerce KPIs across 4 stores.

## Pages Implemented (Feb 2026)
1. **Dashboard** — Status banner, 4 KPI cards w/ sparklines, revenue area chart with Weekly/Monthly toggle, top products list, recent orders table, traffic-source bars.
2. **Analytics** — Same KPI cards, orders volume bar chart (last bar highlighted in volt-lime), cohort retention line chart (new / returning / churn).
3. **Business Status** — Health banner, 3 system stat cards, services list with 60-day uptime bars per service, incident-log timeline.
4. **Reports** — Generated-reports grid (PDF / XLSX / CSV) with download toast, scheduled reports list.
5. **Settings** — Side-tabs for Profile / Notifications / Billing / Store with form controls and toggles.

## What's Been Implemented
- [x] Fixed left sidebar with 5 nav tabs + active state (volt-lime accent bar + lime icon)
- [x] Header: search with ⌘K, notifications dropdown (badge 3), user avatar dropdown
- [x] Pulsing green "All systems operational" status banner with uptime/latency stats
- [x] 4 KPI metric cards with hand-built SVG sparklines + delta badges
- [x] Recharts area chart with custom dark tooltip + Weekly/Monthly toggle
- [x] Recent orders table with status-tinted badges
- [x] Top products list with images, ranks and revenue
- [x] Traffic sources horizontal bars
- [x] Cohort retention line chart with 3 series
- [x] 60-day uptime bar visualization per service
- [x] Incident log timeline
- [x] Toast notifications wired on actions

## Tested (Feb 2026)
- 42/42 frontend assertions passed via testing subagent.

## Backlog / Next
- **P1:** Mobile-first responsive sidebar (currently `hidden lg:flex`) — add hamburger drawer for <1024px.
- **P2:** Dark/light theme toggle.
- **P2:** Wire optional FastAPI/Mongo backend if real data is desired.
- **P2:** Customer detail drawer when clicking a row in Recent Orders.
- **P3:** Saved report scheduling UI.
