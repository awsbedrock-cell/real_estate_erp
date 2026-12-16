# Real Estate ERP prototype (React + Tailwind)

Clickable ERP prototype for an Indian real estate developer – residences, villas, mall leasing,
facility management and an infra (HAM) road project – built from the client's consolidated
**Real Estate BPML** (485 L5 activities across FI, SD, CLM/RE-FX, C4C, PS, MM, QM and PM; a 13-stage
real estate cycle with 125 steps; 111 custom developments; 63 BRDs).
Built to the `static-site-creation` rules: entity mock layer, declarative rules on entities,
tokens, brand config, string layer, lib seams, executable gate.

Company and structure follow the workbook: Real Estate Corp, company codes 1100 / 1200 / 1400 / 1600, plant 1204
(hotel), RE-FX cutover of ABT 35 and Mall 30 rental units (go-live 05.12.2026), ICICI / PNB / SBI bank integration,
Cygnet GSP e-invoice, Pathfinder POS, HR-One payroll, ONE WORLD land register. Everything the workbook does not
give (project names, buyers, tenants, amounts, GSTIN / PAN) is sample data and resets on reload.

## Run

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run lint
bash validate.sh   # static-site-creation gate (or validate.ps1 on Windows)
```

Node 18+ is required. The pre-commit hook runs the gate: `git config core.hooksPath .githooks`.

## How the data is made

`tools/bpml.json` is the client workbook (read once from the Excel). `node tools/model/main.mjs`
builds `tools/state.json`: entities, consistent sample data (prices from the price master, demands
from payment plans and construction stage, receipts with TDS and escrow, leases with turnover rent …),
business rules traced to L5 codes, approvals, L5 → screen map and RBAC. `node tools/codegen.mjs`
turns it into one typed file per entity in `src/data/` (interface, field spec, rules, rows) and
`src/data/codes.ts` (named constants for every status and role).

Thresholds and formulas (RERA 10%, 70% escrow, TDS 194IA, 12% delay interest, 10% forfeiture,
discount authority, 48-hour hold, retention, ₹7,500 CAM GST limit, POC thresholds …) live in the
entity rules (`params` / `formula`), never in screens. Screens call `lib/rules.ts`.

## Edge cases planted in the data

| Where | What you will see |
|---|---|
| Booking desk | Fresh booking with agreement not executed – RERA blocks any demand beyond 10% |
| Milestone demands | Tower B 15th slab cast, QC checklist pending – mass invoice blocked until QC head approves |
| Inventory | An expired hold still blocking a unit; a unit released by an earlier cancellation |
| Collections | L4 defaulters, unidentified receipt in suspense, interest waiver above Sales Head limit |
| Customer changes | Cancellation with forfeiture / brokerage clawback; area change above 3% needs consent |
| Possession | OC missing for Tower A; snags, dues and registry gate the handover |
| Lead desk | Duplicate mobile merged, 15-minute SLA breaches, channel conflicts, 60-day dormancy |
| Facility | Meter going backwards and a 3× spike – invoices on billing block; CAM GST threshold |
| Leasing | Tenant sales missing (MG only), notice inside lock-in, deposit short before fit-out |
| Procure to pay | PO line on another project, 3-way variance, wrong GST code, MSME 45-day clock |
| Land | Owner bank name mismatch and a parcel still with Legal – advance blocked |
| Approvals | Maker ≠ checker everywhere; CFO above ₹50 lakh; MD above 3% discount |

## Home page and sign-in

`#/` is the public home page, `#/login` the sign-in page; every app screen sits behind sign-in and starts at
`#/dashboard`. With `VITE_GOOGLE_CLIENT_ID` set (`.env`, see `.env.example`), the sign-in page shows Google's
official button through Google Identity Services (`src/lib/auth.ts`). Without it a clearly labelled demo
sign-in is used and no Google call is made. The ID token is only decoded in the browser – verify it on a server
before trusting it in production.

## Screens and routes

Every route is listed in `src/App.tsx`. Hash routing is used so the build works on any static host.

| Route | Screen |
|---|---|
| `#/docs` | DocsPage |
| `#/w/overview` | Overview |
| `#/w/approvals` | Approvals |
| `#/w/walker` | Walker |
| `#/w/kpi` | Kpi |
| `#/w/docs` | DocLog |
| `#/w/coverage` | Coverage |
| `#/w/rules` | RulesRegistry |
| `#/w/rbac` | Rbac |
| `#/w/gaps` | Gaps |
| `#/w/upload` | Upload |
| `#/w/print` | Print |
| `#/w/leads` | Leads |
| `#/w/inventory` | Inventory |
| `#/w/booking` | Booking |
| `#/w/demand` | Demand |
| `#/w/collect` | Collections |
| `#/w/changes` | Changes |
| `#/w/possession` | Possession |
| `#/w/facility` | Facility |
| `#/w/leasing` | Leasing |
| `#/w/projects` | Projects |
| `#/w/infra` | Infra |
| `#/w/quality` | Quality |
| `#/w/p2p` | P2p |
| `#/w/maint` | Maintenance |
| `#/w/land` | Land |
| `#/w/payrun` | PayRun |
| `#/w/tax` | Tax |
| `#/w/revrec` | RevRec |
| `#/w/fin` | Financials |
| `#/e/<entity>` | Entity list, form, rules and document flow for all 90 entities |

## Layout

```
src/
  App.tsx            route map
  tokens.css         design truth (colours, radii, shadows, fonts)
  config/            brand, navigation
  strings/           all user-facing copy
  data/              one typed file per entity + bpml, traceability, codes, demo
  lib/               validation (verbatim), rules engine, realestate ops, api / dom / persist seams
  store/             session store and entity helpers
  components/        ui, layout, entity engine, governance bars
  pages/             workbenches (sales, build, fin, home, gov)
tools/               model + codegen (the data source)
```

## Photography

All photos are from Unsplash (free under the Unsplash License) and are bundled in `src/assets/photos/`; the credit line sits under the app panel. Replace them with your own project photos by keeping the same file names.
