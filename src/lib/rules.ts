// Rule engine: runs the declarative RuleSpec data attached to each entity (data/<entity>.ts).
// Named checks below are the only place business logic for guards lives.
import { ENTITIES } from '../data'
import type { Expr, Row, RuleSpec } from '../data/types'
import { validateRecord } from './validation'
import { daysBetween, fill, lakh, money, num, pd, today } from './format'
import { ruleText as T } from '../strings/rules'
import { session, recordRule } from '../store/session'
import { unitRows } from '../data/unit'
import { bookingRows } from '../data/booking'
import { demandRows } from '../data/demand'
import { milestoneRows } from '../data/milestone'
import { checklistRows } from '../data/checklist'
import { leadRows } from '../data/lead'
import { ocRows } from '../data/oc'
import { leaseRows } from '../data/lease'
import { possalesRows } from '../data/possales'
import { depositRows } from '../data/deposit'
import { grnRows } from '../data/grn'
import { gateRows } from '../data/gate'
import { vendRows } from '../data/vend'
import { wbsRows } from '../data/wbs'
import { landownerRows } from '../data/landowner'
import { periodRows } from '../data/period'
import { closeRows } from '../data/close'
import { meterRows } from '../data/meter'
import { boqRows } from '../data/boq'
import { approvalRows } from '../data/approval'
import { ROLE, ST } from '../data/codes'

export interface CheckResult { id: string; ok: boolean | 'warn'; msg: string; title: string }
export type Extra = Record<string, string | number | boolean | undefined>
type Check = (r: Row, x: Extra, rule: RuleSpec) => { ok: boolean | 'warn'; msg: string }
const n = (v: unknown) => Number(v) || 0
const s = (v: unknown) => String(v ?? '')
const P = (rule: RuleSpec, k: string, d = 0) => rule.params?.[k] ?? d
const ok = (msg: string) => ({ ok: true as const, msg })
const bad = (msg: string) => ({ ok: false as const, msg })

const ACTIVE = new Set<string>([ST.Booked, ST.AgreementDone, ST.Registered, ST.Possession, ST.CancellationRequested])
const isActive = (st: unknown) => ACTIVE.has(s(st))
const bookingOf = (so: unknown) => bookingRows.find(b => b.salesOrder === s(so))
const stageMilestone: Record<number, string> = { 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9' }
const roleIs = (...r: string[]) => r.includes(session.role) || session.role === ROLE.Superadmin

export const CHECKS: Record<string, Check> = {
  // ---- inventory and booking ----
  holdAllowed: (r, x, rule) => r.status !== ST.Available ? bad(fill(T.holdBad, { unit: s(r.unit), st: s(r.status) })) : n(x.hours) > P(rule, 'maxHours') ? bad(fill(T.holdTooLong, { h: P(rule, 'maxHours') })) : ok(fill(T.holdOk, { h: n(x.hours) || P(rule, 'maxHours') })),
  unitAvailable: (r, x) => { const u = unitRows.find(y => y.unit === s(r.unit ?? x.unit)); if (!u) return bad(T.unitMissing); const mine = u.status === ST.Hold && (!u.heldBy || u.heldBy === s(x.lead)) && s(u.holdTill) >= today(); return u.status === ST.Available || mine ? ok(fill(T.unitOk, { unit: u.unit })) : bad(fill(T.unitBad, { unit: u.unit, st: u.status === ST.Hold && s(u.holdTill) < today() ? T.holdExpired : u.status })) },
  oneActiveBooking: (r, x) => { const u = s(r.unit ?? x.unit); const other = bookingRows.find(b => b.unit === u && isActive(b.status) && b.salesOrder !== s(r.salesOrder)); return other ? bad(fill(T.dupBooking, { so: other.salesOrder })) : ok(T.okGeneric) },
  discountAuthority: (_r, x, rule) => { const p = n(x.discountPct); if (approvalRows.some(a => a.rule === 'R-SD-03' && a.doc === s(x.unit) && a.st === ST.Approved)) return ok(T.discApproved); if (p <= P(rule, 'managerPct')) return ok(fill(T.discOk, { p, role: ROLE.SalesManager })); if (p <= P(rule, 'headPct')) return roleIs(ROLE.SalesHead, ROLE.MD) ? ok(fill(T.discOk, { p, role: ROLE.SalesHead })) : { ok: 'warn', msg: fill(T.discApproval, { p, role: ROLE.SalesHead }) }; return roleIs(ROLE.MD) ? ok(fill(T.discOk, { p, role: ROLE.MD })) : { ok: 'warn', msg: fill(T.discApproval, { p, role: ROLE.MD }) } },
  gstRate: (_r, x, rule) => ok(fill(T.gstRateOk, { p: x.villa ? P(rule, 'villaPct') : x.affordable ? P(rule, 'affordablePct') : P(rule, 'residentialPct') })),
  buyerPan: (_r, x) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(s(x.pan)) ? ok(T.panOk) : bad(T.panBad),
  reraTenPercent: (r, x, rule) => { const b = bookingOf(r.salesOrder) ?? (r as unknown as typeof bookingRows[number]); if (!b) return ok(T.okGeneric); if (b.agreementStatus !== ST.NotExecuted) return ok(T.reraOk); const cap = b.agreementValue * P(rule, 'maxPct') / 100; const already = demandRows.filter(d => d.salesOrder === b.salesOrder && d.status !== ST.Reversed).reduce((a, d) => a + d.taxable, 0); return already + n(x.taxable) > cap ? bad(fill(T.reraBad, { cap: money(cap), so: b.salesOrder })) : ok(T.reraOk) },
  // ---- demands ----
  milestoneSequence: (r, x) => { const so = s(r.salesOrder); const seq = n(x.seq ?? r.seq); const billed = new Set(demandRows.filter(d => d.salesOrder === so && d.status !== ST.Reversed).map(d => d.seq)); for (let i = 1; i < seq; i++) if (!billed.has(i)) return bad(fill(T.seqBad, { seq: i })); return billed.has(seq) ? bad(fill(T.seqDup, { seq })) : ok(T.seqOk) },
  stageQcApproved: (r, x) => { const seq = n(x.seq ?? r.seq); if (seq <= 2 || !stageMilestone[seq]) return ok(T.okGeneric); const b = bookingOf(r.salesOrder); const t = b ? b.unit.split('-')[1] : ''; if (!t || b!.unit.startsWith('AV')) return ok(T.okGeneric); const ms = milestoneRows.find(m => m.milestone === `MS-${t}-${seq}`); const act = `ACT-${t}-${seq - 2}0`; const cl = checklistRows.find(c => c.activity === act); if (cl && cl.status !== ST.Approved) return bad(fill(T.qcBad, { act })); return ms && ms.status === ST.Achieved ? ok(T.stageOk) : bad(fill(T.stageBad, { t, seq })) },
  // ---- receipts and collections ----
  customerIdentified: (r, x) => s(r.customer ?? x.customer) ? ok(T.okGeneric) : { ok: 'warn', msg: T.suspense },
  tds194ia: (_r, x, rule) => n(x.consideration) >= P(rule, 'threshold') ? ok(fill(T.tdsOk, { tds: money(n(x.exGst) * P(rule, 'ratePct') / 100) })) : ok(T.tdsNa),
  escrowSplit: (_r, x, rule) => ok(fill(T.escrowOk, { amt: money(n(x.net) * P(rule, 'pct') / 100), pct: P(rule, 'pct') })),
  waiverAuthority: (_r, x, rule) => { const need = n(x.amount) > P(rule, 'headLimit') ? ROLE.CFO : ROLE.SalesHead; return roleIs(need, ROLE.CFO) ? ok(fill(T.waiverOk, { role: need })) : bad(fill(T.waiverBad, { role: need, amt: money(x.amount) })) },
  dunningLevel: (_r, x, rule) => { const d = n(x.daysOverdue); const lv = d >= P(rule, 'l4') ? 'L4' : d >= P(rule, 'l3') ? 'L3' : d >= P(rule, 'l2') ? 'L2' : d >= P(rule, 'l1') ? 'L1' : ''; return lv ? (lv === 'L4' ? { ok: 'warn', msg: fill(T.dunL4, { d }) } : ok(fill(T.dunOk, { lv, d }))) : bad(T.dunNone) },
  refundNotNegative: r => n(r.refund) >= 0 ? ok(fill(T.refundOk, { amt: money(r.refund) })) : bad(T.refundBad),
  areaConsent: (r, x, rule) => r.type !== ST.AreaChange ? ok(T.okGeneric) : Math.abs(n(x.changePct)) > P(rule, 'consentPct') && !x.consent ? bad(fill(T.areaConsent, { p: n(x.changePct).toFixed(1), lim: P(rule, 'consentPct') })) : ok(T.areaOk),
  transferNoDues: r => { if (r.type !== ST.TransferOfOwnership) return ok(T.okGeneric); const b = bookingOf(r.salesOrder); return b && (b.overdue > 0 || b.interestDue > 0) ? bad(fill(T.transferBad, { amt: money(b.overdue + b.interestDue) })) : ok(T.transferOk) },
  brokerageThreshold: (r, _x, rule) => { const b = bookingOf(r.salesOrder); const p = b ? b.received / b.totalConsideration * 100 : 0; return p >= P(rule, 'pct') ? ok(T.brkOk) : bad(fill(T.brkBad, { p: p.toFixed(1), need: P(rule, 'pct') })) },
  ocReceived: r => { const u = unitRows.find(y => y.unit === s(r.unit)); return ocRows.some(o => o.tower === u?.tower && o.status === ST.Received) ? ok(T.ocOk) : bad(T.ocBad) },
  handoverChecklist: r => { const miss: string[] = []; if (r.duesCleared !== ST.Yes) miss.push(T.missDues); if (r.inspection !== ST.Cleared) miss.push(T.missSnags); if (r.registry !== ST.Done) miss.push(T.missRegistry); return miss.length ? bad(fill(T.handoverBad, { list: miss.join(', ') })) : ok(T.handoverOk) },
  // ---- CRM ----
  uniqueMobile: r => { const d = leadRows.find(l => l.mobile === r.mobile && l.leadId !== r.leadId && l.stage !== ST.DormantPool); return d ? bad(fill(T.dupLead, { id: d.leadId })) : ok(T.okGeneric) },
  prospectFields: (r, x) => { const to = s(x.to); if ([ST.New, ST.Contacted, ST.NotInterested, ST.FutureProspect, ST.DormantPool].includes(to as never)) return ok(T.okGeneric); const miss = [!n(r.budget) && T.fBudget, !s(r.timeline) && T.fTimeline, !s(r.configuration) && T.fConfig].filter(Boolean); return miss.length ? bad(fill(T.prospectBad, { list: miss.join(', ') })) : ok(T.okGeneric) },
  firstContactSla: (r, _x, rule) => r.stage === ST.New && daysBetween(s(r.createdOn), today()) >= 0 && n(r.firstContactMinutes) === 0 ? { ok: 'warn', msg: T.slaPending } : n(r.firstContactMinutes) > P(rule, 'minutes') ? bad(fill(T.slaBad, { m: n(r.firstContactMinutes) })) : ok(T.okGeneric),
  dormancy: (r, _x, rule) => r.stage === ST.NotInterested && daysBetween(s(r.lastActivity), today()) > P(rule, 'days') ? bad(T.dormant) : ok(T.okGeneric),
  futureProspect: (r, _x, rule) => r.stage === ST.FutureProspect && daysBetween(s(r.lastActivity), today()) > P(rule, 'days') ? { ok: 'warn', msg: T.reactivate } : ok(T.okGeneric),
  channelConflict: (r, _x, rule) => { const o = leadRows.find(l => l.mobile === r.mobile && l.leadId !== r.leadId && (l.source === ST.ChannelPartner) !== (r.source === ST.ChannelPartner)); return o && daysBetween(s(o.createdOn), today()) <= P(rule, 'days') ? { ok: 'warn', msg: fill(T.conflict, { id: o.leadId }) } : ok(T.okGeneric) },
  ticketSla: (r, _x, rule) => { const lim = P(rule, s(r.priority).slice(0, 2).toLowerCase(), 72); return r.status !== ST.Closed && r.status !== ST.Resolved && daysBetween(s(r.openedOn), today()) * 24 > lim ? bad(fill(T.ticketBad, { h: lim })) : ok(T.okGeneric) },
  // ---- facility ----
  meterSanity: (r, _x, rule) => { if (n(r.current) < n(r.previous)) return bad(T.meterBack); const avg = meterRows.filter(m => m.meter === r.meter && m.units > 0).reduce((a, m, _i, arr) => a + m.units / arr.length, 0); return n(r.current) - n(r.previous) > avg * P(rule, 'factor') ? bad(fill(T.meterHigh, { u: num(n(r.current) - n(r.previous)), avg: num(Math.round(avg)) })) : ok(T.okGeneric) },
  facilityGst: (_r, x, rule) => n(x.base) > P(rule, 'threshold') ? ok(fill(T.fmGst, { p: P(rule, 'ratePct') })) : ok(fill(T.fmNoGst, { lim: money(P(rule, 'threshold')) })),
  noSuspectReading: (r, x) => meterRows.some(m => m.fmCustomer === s(r.fmCustomer ?? x.fmCustomer) && m.status === ST.Suspect) ? bad(T.suspect) : ok(T.okGeneric),
  // ---- leasing ----
  posSalesPresent: r => { if (r.rentModel === ST.FixedRent) return ok(T.okGeneric); const p = possalesRows.find(x => x.lease === r.contract); return p && p.status !== ST.Disputed && p.grossSales > 0 ? ok(T.posOk) : { ok: 'warn', msg: T.posMissing } },
  lockInRespected: r => { const months = daysBetween(s(r.startDate), today()) / 30.4; return months < n(r.lockInMonths) ? { ok: 'warn', msg: fill(T.lockIn, { m: Math.ceil(n(r.lockInMonths) - months), amt: money(n(r.monthlyRent) * Math.ceil(n(r.lockInMonths) - months)) }) } : ok(T.okGeneric) },
  depositReceived: r => { const d = depositRows.find(x => x.lease === r.contract); return d && d.received >= d.amount ? ok(T.depOk) : bad(fill(T.depBad, { bal: money(d ? d.amount - d.received : 0) })) },
  oneLeasePerUnit: r => leaseRows.some(l => l.rentalUnit === r.rentalUnit && l.contract !== r.contract && l.status === ST.Active) ? bad(T.leaseDup) : ok(T.okGeneric),
  escalationDue: (r, _x, rule) => { const y = daysBetween(s(r.startDate), today()) / 365; const next = Math.ceil((y + 0.0001) / P(rule, 'years')) * P(rule, 'years'); return ok(fill(T.escNext, { p: P(rule, 'pct'), y: (next - y).toFixed(1) })) },
  rentOverdue: r => r.status === ST.Overdue ? bad(fill(T.rentOver, { d: daysBetween(s(r.dueDate), today()) })) : ok(T.okGeneric),
  // ---- projects / infra ----
  certifiedWithinSubmitted: (r, x) => n(x.certified) > n(r.submitted) ? bad(fill(T.certBad, { sub: money(r.submitted) })) : ok(T.okGeneric),
  executedWithinContract: r => n(r.executedQty) > n(r.contractQty) && r.version !== ST.V2Variation ? bad(T.boqOver) : ok(T.okGeneric),
  withinBudget: (r, x, rule) => { const used = n(r.committed) + n(x.amount); const p = used / (n(r.budget) || 1) * 100; return p > 100 ? bad(fill(T.budgetBad, { over: money(used - n(r.budget)) })) : p >= P(rule, 'warnPct') ? { ok: 'warn', msg: fill(T.budgetWarn, { p: p.toFixed(0) }) } : ok(T.budgetOk) },
  rfiWithinBoq: (r, x) => { const b = boqRows.find(y => y.boqItem === s(x.boqItem)); return b && n(r.qty) > b.contractQty - b.executedQty ? bad(T.rfiOver) : ok(T.okGeneric) },
  // ---- procurement / quality ----
  prApprover: (_r, x, rule) => ok(fill(T.prRoute, { role: n(x.value) > P(rule, 'managerLimit') ? ROLE.CFO : ROLE.ProjectManager })),
  sameProjectLines: (r, x) => x.lineProject && x.lineProject !== r.project ? bad(T.poPlant) : ok(T.okGeneric),
  poReleaseLevel: (r, _x, rule) => { const v = n(r.value); const role = v > P(rule, 'l2') ? ROLE.MD : v > P(rule, 'l1') ? ROLE.CFO : ROLE.ProjectManager; return roleIs(role) ? ok(fill(T.poRelOk, { role })) : bad(fill(T.poRelBad, { role, v: lakh(v) })) },
  budgetForPo: (r, _x, rule) => { const w = wbsRows.find(y => y.project === 'P-' + s(r.project)); if (!w) return ok(T.okGeneric); return CHECKS.withinBudget(w as unknown as Row, { amount: n(r.value) }, rule) },
  gateEntryOpen: (_r, x) => gateRows.some(g => g.gateEntry === s(x.gateEntry) && g.status === ST.In) ? ok(fill(T.gateOk, { no: s(x.gateEntry) })) : bad(T.gateBad),
  challanUnique: (_r, x) => grnRows.some(g => g.gateEntry !== s(x.gateEntry) && gateRows.find(e => e.gateEntry === g.gateEntry)?.challanNo === s(x.challan) && gateRows.find(e => e.gateEntry === g.gateEntry)?.vendor === s(x.vendor)) ? bad(T.challanBad) : ok(T.challanOk),
  postingDateAllowed: (_r, x, rule) => daysBetween(s(x.postingDate), today()) > P(rule, 'backDays') && !roleIs(ROLE.SiteStores) ? bad(fill(T.backDate, { d: P(rule, 'backDays') })) : ok(T.okGeneric),
  approvalChain: (r, x) => r.category === ST.BDepartment && r.deptQc !== ST.Approved && x.step === 'head' ? bad(T.chainB) : ok(T.okGeneric),
  deviationRemark: (_r, x) => x.decision === ST.AcceptWithDeviation && !s(x.remark).trim() ? bad(T.devBad) : ok(T.okGeneric),
  approvalSla: (r, _x, rule) => r.status === ST.Open && n(r.pendingHours) > P(rule, 'hours') ? bad(fill(T.slaQc, { h: n(r.pendingHours) })) : ok(T.okGeneric),
  checklistComplete: (_r, x) => n(x.open) > 0 ? bad(fill(T.clOpen, { n: n(x.open) })) : n(x.notOkNoPhoto) > 0 ? bad(T.clPhoto) : ok(T.clOk),
  // ---- finance ----
  gstinContainsPan: r => r.gstin && r.pan && s(r.gstin).slice(2, 12) !== r.pan ? bad(T.panInGstinBad) : ok(T.okGeneric),
  udyamForMsme: r => /Micro|Small|Medium/.test(s(r.msmeClass)) && !r.udyamNo ? bad(T.udyamBad) : ok(T.okGeneric),
  threeWayMatch: (_r, x, rule) => n(x.invPrice) > n(x.poPrice) * (1 + P(rule, 'tolPct') / 100) ? bad(fill(T.priceVar, { p: ((n(x.invPrice) / n(x.poPrice) - 1) * 100).toFixed(1) })) : n(x.invQty) > n(x.grnQty) ? bad(T.qtyVar) : ok(T.matchOk),
  gstCodeByState: (_r, x) => { const exp = !x.registered ? ST.NoGSTCode : x.sameState ? ST.CGSTPlusSGST : ST.IGST; return s(x.used) === exp ? ok(fill(T.gstOk, { c: exp })) : bad(fill(T.gstBad, { exp, used: s(x.used) })) },
  vendorNotBlocked: r => vendRows.find(v => v.vendor === r.vendor)?.status === ST.Blocked ? bad(T.vendorBlockedBad) : ok(T.okGeneric),
  invoiceNotBlocked: r => r.status === ST.Blocked ? bad(fill(T.invoiceBlockedBad, { reason: s(r.block) })) : ok(T.okGeneric),
  bankVerified: r => vendRows.find(v => v.vendor === r.vendor)?.bankVerified === ST.No ? bad(T.bankBad) : ok(T.okGeneric),
  msmePriority: () => ok(T.okGeneric),
  makerChecker: (r, x) => { const maker = s(x.maker ?? r.createdBy); return maker && maker === session.role ? bad(fill(T.makerCheckerBad, { maker })) : ok(T.makerCheckerOk) },
  approverByAmount: (_r, x, rule) => n(x.amount) > P(rule, 'cfoAbove') && !roleIs(ROLE.CFO, ROLE.MD) ? bad(fill(T.cfoBad, { role: session.role })) : ok(T.okGeneric),
  legalApproved: r => r.legalStatus === ST.Approved ? ok(T.legalOk) : bad(fill(T.legalBad, { st: s(r.legalStatus) })),
  ownersMatched: r => { const bad1 = landownerRows.filter(o => o.land === r.landId && o.match !== ST.Matched); return bad1.length ? bad(fill(T.ownerBad, { list: bad1.map(o => o.ownerName).join(', ') })) : ok(T.ownerOk) },
  sharesTotal100: r => { const t = landownerRows.filter(o => o.land === r.landId).reduce((a, o) => a + o.share, 0); return Math.abs(t - 100) > 0.01 ? bad(fill(T.shareBad, { t })) : ok(T.shareOk) },
  closeTasksDone: () => { const o = closeRows.filter(c => c.status !== ST.Done).length; return o ? bad(fill(T.closeTasksBad, { n: o })) : ok(T.okGeneric) },
  pocThreshold: (r, _x, rule) => n(r.poc) < P(rule, 'minPoc') ? bad(fill(T.pocBad, { p: n(r.poc), min: P(rule, 'minPoc') })) : ok(fill(T.pocOk, { min: P(rule, 'minRealisedPct') })),
  dateOrder: (r, _x, rule) => r[rule.field!] && r[rule.other!] && s(r[rule.other!]) < s(r[rule.field!]) ? bad(fill(T.dateOrderBad, { to: rule.other!, from: rule.field! })) : ok(T.okGeneric),
  refExists: (r, _x, rule) => { const v = r[rule.field!]; if (v === '' || v == null || !ENTITIES[rule.ref!]) return ok(T.okGeneric); const d = ENTITIES[rule.ref!]; return d.rows.some(x => s(x[d.meta.idField]) === s(v)) ? ok(T.okGeneric) : bad(fill(T.refBad, { entity: d.meta.title })) },
  periodOpen: (r, _x, rule) => { const v = s(r[rule.field!]); if (!v) return ok(T.okGeneric); const p = pd(v); const lab = p.toLocaleString('en-US', { month: 'short' }) + '-' + String(p.getFullYear()).slice(2); const per = periodRows.find(x => x.period === lab); return per && per.status === ST.Closed ? bad(fill(T.periodBad, { period: lab })) : ok(T.okGeneric) },
}

const evalExpr = (e: Expr | string | number, r: Row): number => {
  if (typeof e === 'number') return e
  if (typeof e === 'string') return n(r[e])
  const a = e.args.map(x => (e.op === 'daysSince' && typeof x === 'string' ? 0 : evalExpr(x, r)))
  switch (e.op) {
    case 'add': return a.reduce((p, c) => p + c, 0)
    case 'sub': return a.slice(1).reduce((p, c) => p - c, a[0])
    case 'mul': return a.reduce((p, c) => p * c, 1)
    case 'div': return a[0] / (a[1] || 1)
    case 'max': return Math.max(...a)
    case 'min': return Math.min(...a)
    case 'daysSince': return r[String(e.args[0])] ? Math.max(0, daysBetween(s(r[String(e.args[0])]), today())) : 0
  }
}
export const computeValue = (rule: RuleSpec, r: Row) => (rule.expr ? Math.round(evalExpr(rule.expr, r) * 100) / 100 : 0)

/** Apply compute rules that write into real fields. */
export function applyComputes(key: string, r: Row) {
  for (const rule of ENTITIES[key].rules) if (rule.kind === 'compute' && rule.target && rule.target in r) r[rule.target] = computeValue(rule, r)
}

/** Run every guard for an action ('save', 'pgi', 'post', …) and record what fired. */
export function runGuards(key: string, on: string, obj: object, x: Extra = {}, record = true): CheckResult[] {
  const r = obj as Row
  return ENTITIES[key].rules.filter(rule => rule.kind === 'guard' && rule.on === on && rule.check && CHECKS[rule.check]).map(rule => {
    const res = CHECKS[rule.check!](r, x, rule); if (record) recordRule(rule.id, res.ok, res.msg, rule.title)
    return { id: rule.id, ok: res.ok, msg: res.msg, title: rule.title }
  })
}
export const allPass = (rs: CheckResult[]) => rs.every(r => r.ok !== false)

/** Full save validation: spec + unique + guards. Returns {field|ruleId: message}. */
export function validateSave(key: string, r: Row, isNew: boolean, index?: number): Record<string, string> {
  const d = ENTITIES[key]
  const errs: Record<string, string> = { ...validateRecord(r as Record<string, unknown>, d.spec) }
  for (const rule of d.rules.filter(x => x.kind === 'unique' && x.fields)) {
    const f = rule.fields!; const dup = d.rows.some((x, i) => (isNew || i !== index) && f.every(k => s(x[k]) === s(r[k]) && s(r[k]) !== ''))
    if (dup) errs[f[f.length - 1]] = `${rule.id} ${T.duplicateBad}`
  }
  for (const res of runGuards(key, 'save', r, {}, false)) if (res.ok === false) {
    const rule = d.rules.find(x => x.id === res.id)!; errs[rule.field ?? rule.other ?? res.id] = `${res.id} ${res.msg}`
  }
  return errs
}
export function nextNumber(key: string) {
  const d = ENTITIES[key]; const rule = d.rules.find(r => r.kind === 'numbering'); if (!rule) return ''
  const p = rule.prefix ?? ''; const nums = d.rows.map(r => Number(s(r[d.meta.idField]).slice(p.length))).filter(x => !Number.isNaN(x))
  return p + ((nums.length ? Math.max(...nums) : rule.start ?? 1000) + 1)
}
export function deleteBlockers(key: string, id: string): string[] {
  const out: string[] = []
  for (const d of Object.values(ENTITIES)) for (const f of d.meta.fields.filter(f => f.ref === key)) { const c = d.rows.filter(r => s(r[f.name]) === id).length; if (c) out.push(`${c} in ${d.meta.title}`) }
  return out
}
/** Time-based flags (overdue dates, open > 30 days) for list tinting. */
export function isFlagged(key: string, r: Row) {
  const d = ENTITIES[key]; const t = today()
  for (const rule of d.rules.filter(x => x.kind === 'flag')) {
    const st = d.meta.fields.find(f => f.kind === 'st'); const v = st ? s(r[st.name]) : ''
    if (/Closed|Paid|Cleared|Done|Settled|Posted|Approved|Handed over|Refunded|Registered|Achieved|Completed|Received|Resolved|Decided|Booked/.test(v)) continue
    if (rule.check === 'overdue' && r[rule.field!] && s(r[rule.field!]) < t) return true
    if (rule.check === 'openTooLong' && /^(Open|Pending|Draft|Created|Planned|In process|Requested|Raised|Submitted|Offered|Calculated|Waiver pending)$/.test(v) && r.createdOn && daysBetween(s(r.createdOn), t) > n(rule.value)) return true
  }
  return false
}
export const RULE_CLASSES = ['numbering', 'field validation', 'status flow', 'completeness / maker-checker', 'computed / derived', 'cross-entity effects', 'ledger / settlement', 'time-based jobs', 'access', 'audit / versioning', 'referential integrity', 'idempotency / duplicates'] as const
export function coverage(key: string) {
  const d = ENTITIES[key]; const by = Object.fromEntries(RULE_CLASSES.map(c => [c, d.rules.filter(r => r.cls === c)]))
  const n2 = RULE_CLASSES.filter(c => by[c].length).length
  return { byClass: by, n: n2, pct: Math.round(n2 / 12 * 100), pending: d.meta.transactional && n2 / 12 < 0.8 }
}

/** Numeric parameter of an entity rule (thresholds live in data/<entity>.ts, not in screens). */
export function ruleParam(key: string, check: string, name: string, fallback = 0) {
  return ENTITIES[key].rules.find(r => r.check === check)?.params?.[name] ?? fallback
}
/** Evaluate the entity's formula rules in order on the given inputs; returns inputs plus every computed target. */
export function formulas(key: string, inputs: Record<string, number>): Record<string, number> {
  const row: Row = { ...inputs }
  for (const r of ENTITIES[key].rules.filter(x => x.kind === 'formula' && x.target && x.expr)) row[r.target!] = evalExpr(r.expr!, row)
  return row as Record<string, number>
}
