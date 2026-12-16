// Builds tools/state.json — the single source the codegen turns into src/data/*.ts.
import fs from 'node:fs'
import './schema.mjs'
import { TABLES, DB, ORDER, MODS, PEOPLE, TODAY_ISO, addAudit, seedRest } from './core.mjs'
import { seedHero, PARAMS, EDGE } from './seed.mjs'
import { RULES, RCLASS } from './rules.mjs'
import { acts, scenarios, gaps, kpis, brds, L5MAP, HERO_OF, ROLES, RBAC } from './bpml.mjs'

addAudit()
seedRest(t => !!t.rows) // fixed-row masters first (projects, banks, GL …) so hero data can use them
seedHero()
seedRest()
// audit dates follow the business date of each record
const DATEF = ['booking_date', 'invoice_date', 'receipt_date', 'posting_date', 'visit_date', 'opened_on', 'start_date', 'run_date', 'reported_on', 'given_on', 'sent_on', 'inspection_date', 'date', 'period_to', 'read_on', 'last_activity']
for (const k of ORDER) { const f = TABLES[k].fields.find(x => DATEF.includes(x.k)); if (!f) continue
  for (const r of DB[k]) { const d = r[f.k]; if (!d || d > TODAY_ISO) continue; if (k === 'lead') { r.created_on = r.created_on < d ? r.created_on : d; continue } r.created_on = d; if (r.changed_on < d) r.changed_on = d } }
const missing = ORDER.filter(k => !DB[k] || !DB[k].length); if (missing.length) console.log('EMPTY', missing)

const pend = []
let wf = 70000
const A = (m, type, doc, what, amt, role, age, rule) => pend.push({ id: 'WF' + (++wf), m, type, doc, what, amt, role, age, rule, st: 'Pending' })
for (const p of DB.po.filter(p => p.status === 'Pending release')) A('MM', 'Purchase order', p.po, `${DB.vend.find(v => v.vendor === p.vendor).name} – ${p.material_service}`, p.value, p.value > 20000000 ? 'MD' : p.value > 2500000 ? 'CFO' : 'Project Manager', 1, 'R-MM-03')
for (const c of DB.cancel.filter(c => c.status === 'Requested')) A('SD', 'Unit cancellation', c.sales_order, `Non-payment – refund ₹${c.refund.toLocaleString('en-IN')} after forfeiture`, c.received_till_date, 'Sales Head', 2, 'R-SD-13')
for (const d of DB.dunning.filter(d => d.level === 'L4').slice(0, 3)) A('SD', 'Dunning level 4', d.sales_order, 'Final notice before cancellation', d.overdue, 'Sales Head', 1, 'R-SD-12')
const big = DB.interest.filter(i => i.status === 'Calculated').sort((a, b) => b.interest - a.interest)
if (big[0]) { big[0].status = 'Waiver pending'; big[0].waiver_requested = big[0].interest; big[0].waiver_approver = big[0].interest > 100000 ? 'CFO' : 'Sales Head'; A('SD', 'Interest waiver', big[0].sales_order, `Waive ${big[0].days_late} days interest (construction delay goodwill)`, big[0].interest, big[0].waiver_approver, 3, 'R-SD-11') }
for (const b of DB.budsup.filter(b => b.status === 'Requested')) A('PS', 'Supplementary budget', b.wbs, b.reason + ' – steel and RMC', b.amount, 'CFO', 4, 'R-PS-02')
A('SD', 'Discount on unit price', 'CR-C-2203', 'Penthouse – 4.5% on basic for an NRI buyer (above Sales Head limit)', 4100000, 'MD', 1, 'R-SD-03')
A('FI', 'Land advance', 'LND102', 'Malhaur – ₹1.5 Cr advance (owner bank name mismatch)', 15000000, 'CFO', 2, 'R-FI-11')
A('CLM', 'Lease rent-free period', 'GAL-F1-22', 'Fit-out rent-free 90 days for new F&B tenant', 1240000, 'Leasing Head', 2, 'R-CL-06')

const state = { TABLES, ORDER, DB, RULES, BPML: { acts, sc: scenarios, gaps, kpis, brds }, APPROVALS: pend, L5MAP, HERO_OF, MODS, RCLASS, ROLES, RBAC, TODAY: TODAY_ISO, PEOPLE, EDGE, PARAMS }
fs.writeFileSync(new URL('../state.json', import.meta.url), JSON.stringify(state))
console.log('tables', ORDER.length, 'rows', ORDER.reduce((a, k) => a + DB[k].length, 0), 'acts', acts.length, 'rules', RULES.length, 'approvals', pend.length, 'edge', JSON.stringify(EDGE))
