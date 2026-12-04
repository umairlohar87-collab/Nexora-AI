# NEXORA AI — Frontend Guide

Frontend application for **NEXORA AI – The Autonomous AI Workforce**, built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide Icons, and `@xyflow/react`.

## Getting Started

1. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

   | Variable | Default | Description |
   |---|---|---|
   | `NEXT_PUBLIC_API_BASE_URL` | `""` (empty) | Base URL for backend API calls (e.g. `http://localhost:3000` or your API origin). Leave empty for same-origin `/api/*` requests. |
   | `NEXT_PUBLIC_USE_MOCKS` | `"true"` | When `"true"`, uses local mock missions, DAG nodes, SSE log simulation, approval gates, and deliverable reports instead of live backend endpoints. Set to `"false"` when connecting to the live backend. |

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Production type-check & build**:
   ```bash
   npm run build
   ```

## Routes Overview

- `/` — Landing page with hero CTA and interactive mission scenario cards
- `/mission-control` — Command input, live React Flow Agent DAG, SSE terminal, HITL approval banner, and node inspector drawer
- `/agents` — Specialized agent workforce roster (`Researcher`, `Analyst`, `Writer`, `Scheduler`)
- `/approvals` — Human-in-the-Loop pending approval gates queue with editable budgets
- `/deliverables` & `/deliverables/[id]` — Compiled reports vault with `window.print()` PDF export styling
