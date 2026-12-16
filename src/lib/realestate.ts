// Real estate operations shared by the workbenches: cost sheet, receipt allocation, booking totals, interest.
// Every rate comes from the entity rules (ruleParam / formulas), never from a screen.
import { unitRows, type Unit } from '../data/unit'
import { bookingRows, type Booking } from '../data/booking'
import { demandRows, type MilestoneInvoice } from '../data/demand'
import { rcptRows } from '../data/rcpt'
import { interestRows } from '../data/interest'
import { planlineRows } from '../data/planline'
import { schemeRows } from '../data/scheme'
import { formulas, nextNumber, ruleParam, runGuards } from './rules'
import { addDays, daysBetween, today } from './format'
import { session } from '../store/session'
import { ST } from '../data/codes'

export const ACTIVE_BOOKING = new Set<string>([ST.Booked, ST.AgreementDone, ST.Registered, ST.Possession, ST.CancellationRequested])
export const isVilla = (u: Unit) => u.project === '1102'
export const towerOf = (unit: string) => unitRows.find(u => u.unit === unit)?.tower ?? ''
export const unitOf = (unit: string) => unitRows.find(u => u.unit === unit)
export const bookingOfUnit = (unit: string) => bookingRows.find(b => b.unit === unit && ACTIVE_BOOKING.has(b.status))

export function gstPctFor(u: Unit) {
  return isVilla(u) ? ruleParam('booking', 'gstRate', 'villaPct') : u.affordableHousing === ST.Yes ? ruleParam('booking', 'gstRate', 'affordablePct') : ruleParam('booking', 'gstRate', 'residentialPct')
}
/** Cost sheet for a unit from the booking formulas (R-SD-02 … R-SD-05). */
export function costSheet(u: Unit, discountPct = 0, schemeCode = '') {
  const sc = schemeRows.find(s => s.scheme === schemeCode && s.type === ST.PriceDiscount)
  return formulas('booking', { superArea: u.superAreaSqFt, bsp: u.baseRateSqFt, plcRate: u.plcSqFt, floor: isVilla(u) ? 0 : u.floor, slots: u.coveredParking, withClub: isVilla(u) ? 0 : 1, discountPct, schemePerSqft: sc ? sc.value : 0, gstPct: gstPctFor(u) })
}
export const planOf = (plan: string) => planlineRows.filter(p => p.plan === plan).sort((a, b) => a.seq - b.seq)
export const demandsOf = (so: string) => demandRows.filter(d => d.salesOrder === so && d.status !== ST.Reversed).sort((a, b) => a.seq - b.seq)

/** Recompute billed / received / overdue / interest on a booking from its documents. */
export function recalcBooking(b: Booking) {
  const ds = demandsOf(b.salesOrder); const t = today()
  b.billed = ds.reduce((a, d) => a + d.total, 0); b.received = ds.reduce((a, d) => a + d.received, 0)
  b.overdue = ds.filter(d => d.balance > 0 && d.dueDate < t).reduce((a, d) => a + d.balance, 0)
  b.interestDue = interestRows.filter(i => i.salesOrder === b.salesOrder && (i.status === ST.Calculated || i.status === ST.WaiverPending || i.status === ST.Billed)).reduce((a, i) => a + i.interest + i.gstOnInterest, 0)
  for (const d of ds) d.status = d.balance <= 0 ? ST.Paid : d.received > 0 ? ST.PartlyPaid : d.dueDate < t ? ST.Overdue : ST.Open
  const maxLate = Math.max(0, ...ds.filter(d => d.balance > 0 && d.dueDate < t).map(d => daysBetween(d.dueDate, t)))
  b.dunningLevel = maxLate >= 90 ? 'L4' : maxLate >= 60 ? 'L3' : maxLate >= 30 ? 'L2' : maxLate >= 7 ? 'L1' : ST.Dash
}
/** Raise the next milestone invoice of a booking. */
export function raiseDemand(b: Booking, seq: number): MilestoneInvoice | null {
  const line = planOf(b.paymentPlan).find(l => l.seq === seq); if (!line) return null
  const taxable = Math.round(b.agreementValue * line.due / 100); const gst = Math.round(taxable * b.gstRate / 100)
  const d: MilestoneInvoice = { invoice: nextNumber('demand'), salesOrder: b.salesOrder, customer: b.customer, milestone: line.milestone, seq, invoiceDate: today(), dueDate: addDays(today(), 15), taxable, gst, total: taxable + gst, received: 0, balance: taxable + gst, irn: '', sentVia: ST.EMailPlusWhatsApp, status: ST.Open, createdBy: session.role, createdOn: today(), changedOn: today() }
  demandRows.unshift(d); recalcBooking(b); return d
}
/** Post a receipt: TDS 194IA and RERA escrow from the rules, FIFO against open demands, interest on late ones. */
export function postReceipt(b: Booking, amount: number, mode: string) {
  const exGst = Math.round(amount / (1 + b.gstRate / 100))
  const tdsOn = runGuards('rcpt', 'post', { customer: b.customer }, { consideration: b.agreementValue, exGst, net: amount }, true)
  const f = formulas('rcpt', { exGst: b.agreementValue >= ruleParam('rcpt', 'tds194ia', 'threshold') ? exGst : 0, net: amount })
  const tds = Math.round(f.tds); const escrow = Math.round(formulas('rcpt', { exGst: 0, net: amount - tds }).escrow)
  const r = { receipt: nextNumber('rcpt'), customer: b.customer, salesOrder: b.salesOrder, receiptDate: today(), mode, amount: amount - tds, tds194ia: tds, escrowRera70: escrow, bank: ST.ICICIBank, utrChequeNo: 'UTR' + Date.now().toString().slice(-8), status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() }
  rcptRows.unshift(r)
  let left = amount; const late: { d: MilestoneInvoice; days: number; amt: number }[] = []
  for (const d of demandsOf(b.salesOrder).filter(x => x.balance > 0)) { const take = Math.min(left, d.balance); if (!take) break; d.received += take; d.balance -= take; left -= take; const days = daysBetween(d.dueDate, today()); if (days > 0) late.push({ d, days, amt: take }) }
  for (const x of late) {
    const i = formulas('interest', { principal: Math.round(x.amt / (1 + b.gstRate / 100)), days: x.days })
    const existing = interestRows.find(y => y.invoice === x.d.invoice && y.status === ST.Calculated)
    if (existing) { existing.status = ST.Billed; existing.daysLate = x.days } else interestRows.unshift({ interestDoc: nextNumber('interest'), salesOrder: b.salesOrder, invoice: x.d.invoice, daysLate: x.days, ratePA: 12, interest: Math.round(i.interest), gstOnInterest: Math.round(i.gstOnInterest), waiverRequested: 0, waiverApprover: ST.Dash, status: ST.Billed, createdBy: session.role, createdOn: today(), changedOn: today() })
  }
  recalcBooking(b)
  return { receipt: r, excess: left, tds, escrow, checks: tdsOn }
}
