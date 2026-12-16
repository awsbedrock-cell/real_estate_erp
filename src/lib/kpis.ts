// Live KPI calculations from the entity data.
import { leadRows } from '../data/lead'
import { visitRows } from '../data/visit'
import { unitRows } from '../data/unit'
import { bookingRows } from '../data/booking'
import { demandRows } from '../data/demand'
import { interestRows } from '../data/interest'
import { tds26Rows } from '../data/tds26'
import { apinvRows } from '../data/apinv'
import { wbsRows } from '../data/wbs'
import { activityRows } from '../data/activity'
import { checklistRows } from '../data/checklist'
import { lotRows } from '../data/lot'
import { rentobjRows } from '../data/rentobj'
import { rentinvRows } from '../data/rentinv'
import { camRows } from '../data/cam'
import { eqRows } from '../data/eq'
import { possessionRows } from '../data/possession'
import { revrecRows } from '../data/revrec'
import { rcptRows } from '../data/rcpt'
import { sum, today } from './format'
import { ST } from '../data/codes'

const pct = (a: number, b: number) => (a / Math.max(1, b)) * 100
const ACTIVE = new Set<string>([ST.Booked, ST.AgreementDone, ST.Registered, ST.Possession, ST.CancellationRequested])
export const activeBookings = () => bookingRows.filter(b => ACTIVE.has(b.status))
export function liveKpis() {
  const t = today()
  const digital = leadRows.filter(l => /99acres|MagicBricks|Facebook|Google/.test(l.source) && l.stage !== ST.New)
  const act = activeBookings()
  const released = unitRows.filter(u => u.status !== ST.Blocked)
  const sold = unitRows.filter(u => [ST.Booked, ST.Sold, ST.Registered, ST.Possession].includes(u.status as never))
  const billed = sum(demandRows.filter(d => d.status !== ST.Reversed), d => d.total)
  const recd = sum(demandRows, d => d.received)
  const overdue = sum(demandRows.filter(d => d.balance > 0 && d.dueDate < t), d => d.balance)
  const posted = rcptRows.filter(r => r.status === ST.Posted)
  const offered = possessionRows.length
  const leased = sum(rentobjRows.filter(r => r.occupancy !== ST.Vacant), r => r.areaSqFt)
  const rent = sum(rentinvRows, r => r.rent + r.turnoverRent)
  return {
    visitConv: pct(visitRows.filter(v => v.status === ST.Done).length, leadRows.length),
    sla: pct(digital.filter(l => l.firstContactMinutes <= 15).length, digital.length),
    sold: pct(sold.length, released.length), soldN: sold.length, unitsN: released.length,
    salesValue: sum(act, b => b.agreementValue),
    collEff: pct(recd, billed), overdue,
    interest: sum(interestRows.filter(i => i.status !== ST.Waived), i => i.interest + i.gstOnInterest),
    cancel: pct(bookingRows.filter(b => b.status === ST.Cancelled || b.status === ST.CancellationRequested).length + 1, bookingRows.length + 1),
    possOnTime: pct(possessionRows.filter(p => p.status === ST.HandedOver).length, offered),
    escrow: pct(sum(posted, r => r.escrowRera70), sum(posted, r => r.amount) * 0.7),
    tdsMatched: pct(tds26Rows.filter(x => x.status === ST.Matched).length, tds26Rows.length),
    msme: pct(apinvRows.filter(a => a.msmeDaysTo45 >= 0 || a.status === ST.Paid).length, apinvRows.length),
    revenue: sum(revrecRows, r => r.revenueToDate),
    budget: pct(sum(wbsRows, w => w.committed), sum(wbsRows, w => w.budget)),
    slip: pct(activityRows.filter(a => a.status === ST.Delayed).length, activityRows.filter(a => a.status !== ST.NotStarted && a.status !== ST.Completed).length),
    clFirst: pct(checklistRows.filter(c => c.status === ST.Approved && c.revision === 0).length, checklistRows.filter(c => c.status === ST.Approved).length),
    lotSla: pct(lotRows.filter(l => l.pendingHours <= 48).length, lotRows.length),
    occupancy: pct(leased, sum(rentobjRows, r => r.areaSqFt)),
    rentColl: pct(sum(rentinvRows, r => r.paid), sum(rentinvRows, r => r.total)),
    turnoverShare: pct(sum(rentinvRows, r => r.turnoverRent), rent),
    fmOnTime: pct(camRows.filter(c => c.status !== ST.BillingBlock).length, camRows.length),
    eqAvail: pct(eqRows.filter(e => e.status === ST.Running || e.status === ST.Idle).length, eqRows.length),
  }
}
