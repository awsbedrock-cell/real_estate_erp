// BPML from the client workbook: activities (with derived roles), cycle scenarios, custom developments, KPIs,
// L5 → screen traceability and RBAC.
import fs from 'node:fs'
import { TABLES } from './core.mjs'

const raw = JSON.parse(fs.readFileSync(new URL('../bpml.json', import.meta.url)))
const MOD = { FI: 'FI', SD: 'SD', 'CLM (RE-FX)': 'CLM', 'C4C (CRM)': 'CRM', PS: 'PS', MM: 'MM', QM: 'QM', PM: 'PM' }
const code = s => String(s || '').split(' - ')[0].trim()

// Role who performs the activity. The workbook has no "Who does it" column, so roles are derived from the sub-process.
const ROLE_BY = [
  [/^FI01/, 'Finance Head'], [/^FI02D/, 'Treasury'], [/^FI02/, 'Accounts Payable'], [/^FI03C|^FI03G/, 'Collections'], [/^FI03D|^FI03E|^FI03F/, 'CRM Executive'], [/^FI03/, 'Accounts Receivable'],
  [/^FI04/, 'General Ledger'], [/^FI05/, 'Treasury'], [/^FI06/, 'Fixed Assets'], [/^FI07/, 'Tax Team'], [/^FI0[89]/, 'General Ledger'], [/^FI1[01]/, 'Finance Head'],
  [/^FI12B01-0[2]/, 'Legal'], [/^FI12B01-03/, 'Finance Head'], [/^FI12B/, 'Land Team'], [/^FI12A/, 'Accounts Payable'], [/^FI13/, 'Master Data Team'],
  [/^SD01A/, 'Sales Admin'], [/^SD01B01-(01|0[6-9]|26|27)/, 'Sales Manager'], [/^SD01B01-(02|03|04|05|28|29)/, 'CRM Executive'], [/^SD01B01-(07|10|13)/, 'Collections'], [/^SD01B01-(14|18)/, 'Sales Head'], [/^SD01B01-(12|15|16)/, 'Accounts Receivable'], [/^SD01B01-25/, 'Master Data Team'], [/^SD01B01/, 'CRM Executive'], [/^SD01B02/, 'Sales Admin'], [/^SD01B03/, 'Accounts Receivable'], [/^SD01C/, 'Sales Head'],
  [/^SD02/, 'Site Stores'], [/^SD03/, 'Infra Billing'], [/^SD04/, 'Facility Manager'],
  [/^CM01/, 'Leasing Admin'], [/^CM03/, 'Leasing Accounts'], [/^CM06/, 'Hotel Finance'], [/^CM0/, 'Leasing Manager'],
  [/^CR01(H|I|J|K)/, 'Sales Manager'], [/^CR01M/, 'Sales Head'], [/^CR01/, 'Pre-sales Executive'], [/^CR02(C|D|E)/, 'Possession Team'], [/^CR02/, 'CRM Executive'],
  [/^PS02B/, 'Project Manager'], [/^PS0[12]/, 'Project Planner'], [/^PS03C/, 'Infra Billing'], [/^PS03/, 'Site Engineer'], [/^PS04/, 'Project Manager'],
  [/^MM01/, 'Master Data Team'], [/^MM02A/, 'Site Engineer'], [/^MM02/, 'Purchase'], [/^MM03/, 'Site Stores'], [/^MM04/, 'Accounts Payable'],
  [/^QM01A01-0[34]/, 'QC Head'], [/^QM/, 'QC Engineer'], [/^PM/, 'Plant & Machinery'],
]
export const roleOf = c => (ROLE_BY.find(([r]) => r.test(c)) || [0, 'Superadmin'])[1]

export const acts = []
for (const [sheet, m] of Object.entries(MOD)) for (const r of raw[sheet].slice(4)) if (r[3]) {
  const c = code(r[3]); acts.push({ m, l2: r[0], l3: r[1], l4: r[2], l5: r[3], what: r[4] || '', uc: r[7] && r[7] !== '—' ? r[7] : '', who: /\bauto|automatic|real-time api|seamless sync/i.test(r[3] + ' ' + (r[4] || '')) ? 'System' : roleOf(c), tc: r[5] || '', fit: r[6] || '', reuse: r[8] || '' })
}
const mapM = s => MOD[s] || s
export const scenarios = raw['Real Estate Cycle'].slice(4).filter(r => r[0]).map(r => ({ s: r[0], n: +r[1], what: r[2], m: mapM(r[3]), act: r[4], who: roleOf(code(r[4])), out: r[6], story: r[7] }))
export const gaps = raw['Custom Developments'].slice(4).filter(r => r[0] !== '' && r[1]).map(r => ({ id: 'CD-' + String(r[0]).padStart(3, '0'), type: r[2], title: r[1], m: String(r[3]).split(',')[0].trim().replace('C4C', 'CRM').replace('CLM (RE-FX)', 'CLM'), code: String(r[4]), what: String(r[5]), reuse: '', lvl: String(r[6]), phase: 'Built' }))
export const brds = raw['BRD Index'].slice(4).filter(r => r[0]).map(r => ({ no: String(r[0]), m: r[1], title: r[2], shared: r[3], codes: String(r[4]) }))
// KPIs: the workbook has none, so these are proposed management KPIs computed live from the data.
export const kpis = [
  ['CRM', 'Lead to site-visit conversion', 'Site visits done ÷ leads (90 days)', '22%', 'Leads, site visits', 'Weekly', 'Sales Head'],
  ['CRM', 'First contact within SLA', 'Digital leads called in ≤ 15 min ÷ digital leads', '85%', 'Leads', 'Daily', 'Pre-sales lead'],
  ['CRM', 'Cost per booking by source', 'Lead cost ÷ bookings, per source', '₹1.8 L', 'Lead sources, bookings', 'Monthly', 'Marketing'],
  ['SD', 'Inventory sold', 'Units booked ÷ units released', '58%', 'Unit master', 'Weekly', 'Sales Head'],
  ['SD', 'Sales value booked', 'Agreement value of active bookings', '₹612 Cr', 'Bookings', 'Weekly', 'Sales Head'],
  ['SD', 'Collection efficiency', 'Received ÷ billed (to date)', '93%', 'Demands, receipts', 'Monthly', 'CFO'],
  ['SD', 'Overdue receivables', 'Billed and unpaid past due date', '₹9.4 Cr', 'Demands', 'Daily', 'Collections'],
  ['SD', 'Interest on delay billed', 'Interest + GST billed on late payments', '₹38 L', 'Interest docs', 'Monthly', 'Collections'],
  ['SD', 'Cancellation rate', 'Cancelled ÷ total bookings', '1.5%', 'Bookings', 'Quarterly', 'Sales Head'],
  ['SD', 'Possession on time', 'Handed over within 30 days of offer ÷ offered', '75%', 'Possession tracker', 'Monthly', 'CRM Head'],
  ['FI', 'RERA escrow compliance', 'Escrow transferred ÷ 70% of collections', '100%', 'Receipts, bank', 'Daily', 'CFO'],
  ['FI', 'TDS 194IA matched', 'Customers matched with 26AS ÷ all', '88%', 'TDS reconciliation', 'Monthly', 'Tax Team'],
  ['FI', 'MSME paid within 45 days', 'MSME invoices paid on time ÷ due', '100%', 'Vendor invoices', 'Monthly', 'Accounts Payable'],
  ['FI', 'Revenue recognised (POC)', 'POC × sold value of eligible units', '₹410 Cr', 'Revenue recognition', 'Monthly', 'Finance Head'],
  ['PS', 'Budget consumed', '(Commitment + actual) ÷ budget, per WBS', '72%', 'WBS', 'Weekly', 'Project Manager'],
  ['PS', 'Cost per sq.ft. (saleable)', 'Estimated cost ÷ saleable area', '₹2,380', 'Projects', 'Monthly', 'Project Manager'],
  ['PS', 'Schedule slippage', 'Delayed activities ÷ activities in progress', '12%', 'Network activities', 'Weekly', 'Project Manager'],
  ['QM', 'Checklist first-time approval', 'Approved on revision 0 ÷ approved', '80%', 'Checklists', 'Monthly', 'QC Head'],
  ['QM', 'Material approvals within SLA', 'Usage decisions ≤ 48 h ÷ all', '90%', 'Inspection lots', 'Weekly', 'QC Head'],
  ['CLM', 'Mall occupancy', 'Leased area ÷ leasable area', '93%', 'Rental units', 'Monthly', 'Leasing Head'],
  ['CLM', 'Rent collection', 'Rent paid ÷ rent billed (month)', '84%', 'Rent invoices', 'Monthly', 'Leasing Accounts'],
  ['CLM', 'Turnover rent share', 'Turnover rent ÷ total rent', '18%', 'Rent invoices', 'Monthly', 'Leasing Head'],
  ['SD', 'Facility billing on time', 'CAM invoices released without block ÷ all', '97%', 'CAM invoices', 'Monthly', 'Facility Manager'],
  ['PM', 'Equipment availability', 'Running ÷ all equipment', '86%', 'Equipment', 'Daily', 'Plant & Machinery'],
].map(([m, k, f, ex, src, freq, own], i) => ({ id: ["visitConv", "sla", "costBooking", "sold", "salesValue", "collEff", "overdue", "interest", "cancel", "possOnTime", "escrow", "tdsMatched", "msme", "revenue", "budget", "costSqft", "slip", "clFirst", "lotSla", "occupancy", "rentColl", "turnoverShare", "fmOnTime", "eqAvail"][i], m, k, f, ex, src, freq, own }))

// ---- L5 → screen. 'h-x' = workbench x, otherwise an entity key. Exact L5 first, then L4, then L3, then L2. ----
const MAP = {
  // FI
  FI01A01: 'gl', FI01A02: 'vend', 'FI01A02-07': 'h-p2p', FI01A03: 'bank', FI01A04: 'asset', FI01A05: 'plant', FI01A06: 'plant', FI01A07: 'gl',
  FI02A01: 'h-p2p', FI02A03: 'h-p2p', FI02A04: 'h-p2p', FI02A: 'apinv', FI02B: 'apinv', FI02C: 'apinv', FI02D01: 'apinv', FI02D02: 'h-payrun', FI02D03: 'h-payrun', FI02D04: 'apinv', FI02D05: 'h-payrun', FI02D06: 'jv', FI02D07: 'h-print',
  FI03A01: 'h-demand', FI03A02: 'asset', FI03A03: 'scrapso', FI03A04: 'h-leasing', FI03A05: 'h-collect', FI03A06: 'jv', FI03A07: 'scrapso', FI03A08: 'h-changes', FI03A09: 'h-demand', FI03B: 'h-demand',
  FI03C01: 'h-booking', FI03C02: 'h-collect', FI03C03: 'h-collect', FI03C04: 'h-tax', FI03C05: 'h-collect', 'FI03C05-01': 'h-print', 'FI03C05-02': 'h-upload',
  FI03D: 'h-changes', FI03E: 'h-changes', FI03F: 'h-changes', FI03G: 'h-collect',
  FI04A: 'jv', FI04B: 'jv', FI04C: 'jv', FI04D: 'jv', FI04E: 'jv', FI04F: 'h-print',
  FI05A01: 'jv', FI05A02: 'bankst', FI05A03: 'jv', FI05A04: 'h-print', FI06A: 'asset', FI07A01: 'h-tax', FI07A02: 'h-tax', FI07B01: 'h-tax', FI08A: 'jv',
  FI09A02: 'bankst', FI09A04: 'h-fin', FI09A05: 'asset', FI09A06: 'period', FI09A08: 'h-revrec', FI09A: 'h-fin',
  FI10A: 'h-fin', FI10B: 'h-fin', FI10C01: 'gl', FI10C02: 'vend', FI10C03: 'bank', FI10C04: 'plant', FI10C05: 'asset', 'FI10D01-01': 'h-collect', 'FI10D02-01': 'h-collect', 'FI10D03-01': 'h-tax', 'FI10D04-01': 'h-revrec', 'FI10D05-01': 'h-fin', 'FI10D06-01': 'h-fin', 'FI10D07-01': 'jv', 'FI10D08-01': 'h-tax', 'FI10D09-01': 'h-payrun',
  FI11A: 'h-revrec', FI12A: 'h-land', FI12B: 'h-land', FI13A: 'h-upload',
  // SD
  SD01A01: 'cust', SD01A02: 'h-inventory', SD01A03: 'parking', SD01A04: 'price', SD01A05: 'broker', SD01A06: 'payplan', SD01A07: 'plant', SD01A08: 'scheme', SD01A09: 'h-booking', 'SD01A09-02': 'h-upload', SD01A10: 'h-inventory',
  'SD01B01-01': 'h-booking', 'SD01B01-02': 'h-demand', 'SD01B01-03': 'h-demand', 'SD01B01-04': 'h-demand', 'SD01B01-05': 'h-demand', 'SD01B01-06': 'h-collect', 'SD01B01-07': 'h-collect', 'SD01B01-08': 'h-booking', 'SD01B01-09': 'h-booking',
  'SD01B01-10': 'h-collect', 'SD01B01-11': 'h-changes', 'SD01B01-12': 'h-changes', 'SD01B01-13': 'h-collect', 'SD01B01-14': 'h-collect', 'SD01B01-15': 'demand', 'SD01B01-16': 'rcpt', 'SD01B01-17': 'h-changes', 'SD01B01-18': 'h-changes', 'SD01B01-19': 'loan',
  'SD01B01-20': 'h-changes', 'SD01B01-21': 'h-changes', 'SD01B01-22': 'h-changes', 'SD01B01-23': 'chg', 'SD01B01-24': 'chg', 'SD01B01-25': 'h-upload', 'SD01B01-26': 'h-booking', 'SD01B01-27': 'chg', 'SD01B01-28': 'h-demand', 'SD01B01-29': 'h-possession',
  SD01B02: 'brokerage', SD01B03: 'cnote', 'SD01C01-01': 'booking', 'SD01C01-02': 'h-inventory', 'SD01C01-03': 'agreement', 'SD01C01-04': 'booking', 'SD01C01-05': 'agreement', 'SD01C01-06': 'cnote',
  SD02A01: 'cust', SD02A02: 'mat', SD02A03: 'price', SD02: 'scrapso', SD03A01: 'cust', SD03A02: 'boq', SD03A03: 'price', SD03B: 'h-infra', SD03C: 'eqrent',
  SD04A01: 'fmcust', SD04A02: 'fmcust', SD04B: 'h-facility', SD04C: 'h-facility', SD04D: 'h-facility', SD04E: 'cam', SD04F: 'h-facility',
  // CLM
  CM01A: 'bizent', CM01B: 'building', CM01C: 'rentobj', CM01D: 'tenant', CM02A01: 'h-leasing', 'CM02A01-03': 'rentobj', 'CM02A01-06': 'asset', CM02B: 'deposit', CM02C: 'h-leasing', CM03: 'h-leasing', CM03D: 'rentinv', CM04: 'notice', CM05: 'notice', CM06: 'hotelfc',
  // CRM
  CR01A: 'h-leads', CR01B: 'h-leads', CR01C: 'h-leads', CR01D: 'h-leads', CR01E: 'h-leads', CR01F: 'h-leads', CR01G: 'visit', CR01H: 'h-leads', CR01I: 'h-leads', CR01J: 'h-booking', CR01K: 'h-booking', CR01L: 'h-leads', CR01M: 'h-leads',
  CR02A: 'ticket', CR02B: 'ticket', CR02C: 'h-possession', CR02D: 'feedback', CR02E: 'h-possession', CR02F: 'ticket',
  // PS / MM / QM / PM
  PS01A: 'h-projects', PS01B01: 'activity', PS01B02: 'milestone', PS02A: 'costplan', PS02B: 'h-projects', PS03A: 'boq', PS03B: 'h-quality', PS03C: 'h-infra', PS04: 'h-projects',
  MM01: 'mat', MM02: 'h-p2p', MM03: 'h-p2p', MM04: 'h-print',
  QM01: 'h-quality', QM02: 'h-quality', PM01A01: 'eq', 'PM01A01-01': 'floc', PM02: 'h-maint', PM03: 'h-maint',
}
export const L5MAP = {}
for (const a of acts) {
  const c = code(a.l5); const keys = [c, c.slice(0, 7), c.slice(0, 5), c.slice(0, 4)]
  const t = keys.map(k => MAP[k]).find(Boolean); if (!t) throw new Error('No screen for ' + c)
  if (!t.startsWith('h-') && !TABLES[t]) throw new Error('Unknown entity ' + t + ' for ' + c)
  L5MAP[c] = t
}
// Entity → workbench that acts on it.
export const HERO_OF = {
  lead: 'leads', visit: 'leads', opp: 'leads', channel: 'leads', unit: 'inventory', tower: 'inventory', parking: 'inventory', booking: 'booking', price: 'booking', scheme: 'booking', payplan: 'booking', planline: 'booking', agreement: 'booking',
  demand: 'demand', rcpt: 'collect', interest: 'collect', dunning: 'collect', cancel: 'changes', chg: 'changes', cnote: 'changes', oc: 'possession', possession: 'possession', inspect: 'possession',
  fmcust: 'facility', cam: 'facility', meter: 'facility', lease: 'leasing', possales: 'leasing', rentinv: 'leasing', deposit: 'leasing', proj: 'projects', wbs: 'projects', budsup: 'projects', milestone: 'projects',
  rfi: 'quality', checklist: 'quality', dpr: 'quality', lot: 'quality', infracon: 'infra', rabill: 'infra', boq: 'infra', pr: 'p2p', po: 'p2p', gate: 'p2p', grn: 'p2p', apinv: 'payrun', payrun: 'payrun',
  land: 'land', landowner: 'land', tds26: 'tax', gstcode: 'tax', revrec: 'revrec', fs: 'fin', close: 'fin', notif: 'maint', mo: 'maint', eq: 'maint',
}
// Roles and RBAC from the derived "who": rights by verb in the L5 name.
export const ROLES = {}, RBAC = {}
const right = l5 => /approv|release|waive|sign-off|decision/i.test(l5) ? 'A' : /post|payment|run|invoice|billing|print|settle|recogni|close/i.test(l5) ? 'P' : /change|edit|modif|amend|block|extend|delet|transfer|shift|adjust|revers/i.test(l5) ? 'U' : /display|report|register|dashboard|analys|tracker|ledger/i.test(l5) ? 'R' : 'C'
for (const a of acts) {
  const r = (ROLES[a.who] ||= { acts: 0, mods: [] }); r.acts++; if (!r.mods.includes(a.m)) r.mods.push(a.m)
  const t = L5MAP[code(a.l5)]; const ents = t.startsWith('h-') ? Object.keys(HERO_OF).filter(k => HERO_OF[k] === t.slice(2)) : [t]
  for (const e of ents) { const m = (RBAC[e] ||= {}); const s = (m[a.who] ||= ['R']); const p = right(a.l5); if (!s.includes(p)) s.push(p) }
}
