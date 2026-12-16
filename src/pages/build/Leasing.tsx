import { useState } from 'react'
import { S } from '../../strings'
import { months } from '../../data/demo'
import { leaseRows, type Lease } from '../../data/lease'
import { tenantRows } from '../../data/tenant'
import { rentobjRows } from '../../data/rentobj'
import { possalesRows } from '../../data/possales'
import { rentinvRows } from '../../data/rentinv'
import { depositRows } from '../../data/deposit'
import { noticeRows } from '../../data/notice'
import { addDoc, audit, commit, session, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { formulas, nextNumber, runGuards, type CheckResult } from '../../lib/rules'
import { api } from '../../lib/api'
import { addDays, daysBetween, dd, fill, lakh, money, num, sum, today } from '../../lib/format'
import { Badge, Button, Card, Grid, RuleBox, StatCard, Table, Tabs } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { PROJECT, ST } from '../../data/codes'

type K = 'roll' | 'turnover' | 'billing' | 'events' | 'vacancy'
const brand = (t: string) => tenantRows.find(x => x.tenant === t)?.brandName ?? t
const projOf = (u: string) => (u.startsWith('GAL') ? PROJECT.P1201 : PROJECT.P1202)
export function Leasing() {
  useStore()
  const T = S.lease
  const [tab, setTab] = useState<K>('roll')
  const [res, setRes] = useState<CheckResult[]>([])
  const leases = leaseRows.filter(l => inProject(projOf(l.rentalUnit)))
  const units = rentobjRows.filter(r => inProject(projOf(r.rentalUnit)))
  const occ = sum(units.filter(u => u.occupancy !== ST.Vacant), u => u.areaSqFt) / Math.max(1, sum(units, u => u.areaSqFt)) * 100
  const turnover = (l: Lease) => {
    const p = possalesRows.find(x => x.lease === l.contract); const f = formulas('lease', { area: l.areaSqFt, mgRate: l.mgRentSqFt, sales: p?.grossSales ?? 0, prs: l.revenueShare, overdue: 0, daysLate: 0 })
    const ok = p && p.status !== ST.Disputed && p.grossSales > 0
    const pay = !ok ? 0 : l.rentModel === ST.MinimumGuarantee ? Math.max(0, f.share - f.mgRent) : f.share
    return { p, mg: f.mgRent, share: ok ? f.share : 0, pay }
  }
  const pull = () => { const ls = leases.filter(l => l.revenueShare > 0); ls.forEach(l => api.pullPosSales(l.contract)); commit(); toast(fill(T.pulled, { n: ls.length })) }
  const bill = () => {
    let n = 0, w = 0; const out: CheckResult[] = []
    for (const l of leases.filter(x => x.status === ST.Active || x.status === ST.NoticeGiven)) {
      const r = runGuards('lease', 'bill', l); if (r.some(x => x.ok === 'warn')) { w++; out.push(...r.filter(x => x.ok !== true)) }
      const inv = rentinvRows.find(x => x.lease === l.contract); const t = turnover(l)
      if (inv) { inv.rent = l.rentModel === ST.PureRevenueShare ? 0 : Math.round(t.mg); inv.turnoverRent = Math.round(t.pay); inv.gst = Math.round((inv.rent + inv.turnoverRent + inv.cam) * 0.18); inv.total = inv.rent + inv.turnoverRent + inv.cam + inv.electricity + inv.gst; if (inv.status !== ST.Paid && inv.status !== ST.Overdue) inv.status = ST.Posted }
      n++
    }
    setRes(out.slice(0, 6)); addDoc(S.docType.rentInvoice, 'RE-FX-RUN-' + today().slice(5, 7), months[months.length - 1], `${n}`, 'CLM'); commit(); toast(fill(T.billed, { n, w }), w ? 'warn' : 'ok')
  }
  const notice = (l: Lease) => {
    const r = runGuards('lease', 'notice', l); setRes(r)
    const no = nextNumber('notice'); noticeRows.unshift({ notice: no, lease: l.contract, type: ST.TenantNotice, givenOn: today(), effective: addDays(today(), l.noticePeriodMonths * 30), withinLockIn: r.some(x => x.ok === 'warn') ? ST.Yes : ST.No, status: ST.Given, createdBy: session.role, createdOn: today(), changedOn: today() })
    l.status = ST.NoticeGiven; addDoc(S.docType.notice, no, l.contract, brand(l.tenant), 'CLM'); commit(); toast(fill(T.noticeDone, { no, lc: l.contract }), r.some(x => x.ok === 'warn') ? 'warn' : 'ok')
  }
  const renew = (l: Lease) => { l.endDate = addDays(l.endDate, 365 * 9); l.status = ST.Active; noticeRows.unshift({ notice: nextNumber('notice'), lease: l.contract, type: ST.Renewal, givenOn: today(), effective: today(), withinLockIn: ST.No, status: ST.Renewed, createdBy: session.role, createdOn: today(), changedOn: today() }); audit(T.renew, l.contract); commit(); toast(fill(T.renewed, { lc: l.contract })) }
  const fitout = (u: string) => { const l = leaseRows.find(x => x.rentalUnit === u); if (!l) return; const r = runGuards('lease', 'handover', l); setRes(r); if (r.some(x => x.ok === false)) { commit(); return } const ro = rentobjRows.find(x => x.rentalUnit === u); if (ro) ro.occupancy = ST.Occupied; commit(); toast(fill(T.handed, { u })) }
  const invs = rentinvRows.filter(i => leases.some(l => l.contract === i.lease))
  return (
    <>
      <WorkbenchHeader wb="leasing" actions={<><Button onClick={pull}>{T.pull}</Button><Button variant="primary" onClick={bill}>{T.bill}</Button></>} />
      <Grid cols={4}>
        <StatCard label={T.occupancy} value={`${num(Math.round(occ * 10) / 10)}%`} hint={`${num(sum(units, u => u.areaSqFt))} sq.ft. ${T.leasable.toLowerCase()}`} />
        <StatCard label={T.rentRoll} value={lakh(sum(leases, l => l.monthlyRent))} /><StatCard label={T.payable} value={lakh(sum(leases, l => turnover(l).pay))} tone="up" />
        <StatCard label={T.overdue} value={lakh(sum(invs.filter(i => i.status === ST.Overdue), i => i.total))} tone="dn" />
      </Grid>
      {res.length > 0 && <Card className="mt-3">{res.map(r => <RuleBox key={r.id + r.msg + r.title} r={r} />)}</Card>}
      <Card className="mt-3">
        <Tabs tabs={(Object.keys(T.tabs) as K[]).map(k => ({ key: k, label: T.tabs[k] }))} value={tab} onChange={setTab} />
        {tab === 'roll' && <Table rows={leases} maxHeight="520px" rowTone={l => (l.endDate < addDays(today(), 90) ? 'warn' : '')} columns={[
          { key: 'c', label: '#', render: l => <b>{l.contract}</b> }, { key: 't', label: T.tenant, render: l => brand(l.tenant) }, { key: 'u', label: T.unit, render: l => l.rentalUnit }, { key: 'a', label: T.area, numeric: true, render: l => num(l.areaSqFt) },
          { key: 'm', label: T.model, render: l => <span className="text-xs">{l.rentModel}</span> }, { key: 'g', label: T.mg, numeric: true, render: l => num(l.mgRentSqFt) }, { key: 's', label: T.share, numeric: true, render: l => (l.revenueShare ? `${l.revenueShare}%` : '—') },
          { key: 'r', label: T.rent, numeric: true, render: l => money(l.monthlyRent) }, { key: 'e', label: T.end, render: l => dd(l.endDate) }, { key: 'st', label: T.status, render: l => <Badge value={l.status} /> },
          { key: 'x', label: '', nowrap: true, render: l => <span className="flex gap-1">{l.status === ST.Active && <Button size="sm" onClick={() => notice(l)}>{T.notice}</Button>}{l.endDate < addDays(today(), 120) && <Button size="sm" onClick={() => renew(l)}>{T.renew}</Button>}</span> }]} />}
        {tab === 'turnover' && <Table rows={leases.filter(l => l.revenueShare > 0)} columns={[
          { key: 't', label: T.tenant, render: l => brand(l.tenant) }, { key: 'm', label: T.model, render: l => <span className="text-xs">{l.rentModel}</span> },
          { key: 's', label: T.sales, numeric: true, render: l => { const t = turnover(l); return t.p && t.p.grossSales ? money(t.p.grossSales) : <Badge value={T.missing} tone="bad" /> } },
          { key: 'g', label: T.mgRent, numeric: true, render: l => money(turnover(l).mg) }, { key: 'h', label: T.shareAmt, numeric: true, render: l => money(turnover(l).share) },
          { key: 'p', label: T.payable, numeric: true, render: l => <b>{money(turnover(l).pay)}</b> }]} />}
        {tab === 'billing' && <Table rows={invs} maxHeight="520px" rowTone={i => (i.status === ST.Overdue ? 'bad' : '')} columns={[
          { key: 'i', label: T.inv, render: i => <b>{i.invoice}</b> }, { key: 't', label: T.tenant, render: i => brand(leaseRows.find(l => l.contract === i.lease)?.tenant ?? '') }, { key: 'r', label: T.rent, numeric: true, render: i => money(i.rent) },
          { key: 'o', label: T.payable, numeric: true, render: i => money(i.turnoverRent) }, { key: 'c', label: T.cam, numeric: true, render: i => money(i.cam) }, { key: 'e', label: T.elec, numeric: true, render: i => money(i.electricity) }, { key: 'g', label: T.gst, numeric: true, render: i => money(i.gst) },
          { key: 'tt', label: T.total, numeric: true, render: i => money(i.total) }, { key: 'd', label: T.due, render: i => dd(i.dueDate) },
          { key: 'n', label: T.interest, numeric: true, render: i => (i.status === ST.Overdue ? money(formulas('lease', { area: 0, mgRate: 0, sales: 0, prs: 0, overdue: i.total, daysLate: daysBetween(i.dueDate, today()) }).delayInterest) : '—') }, { key: 's', label: T.status, render: i => <Badge value={i.status} /> }]} />}
        {tab === 'events' && <Table rows={noticeRows} columns={[{ key: 'n', label: '#', render: n => n.notice }, { key: 'l', label: S.lease.tenant, render: n => brand(leaseRows.find(l => l.contract === n.lease)?.tenant ?? '') }, { key: 't', label: S.chg.type, render: n => n.type }, { key: 'g', label: S.dem.stage, render: n => dd(n.givenOn) }, { key: 'e', label: T.end, render: n => dd(n.effective) }, { key: 'k', label: T.lockIn, render: n => n.withinLockIn }, { key: 's', label: '', render: n => <Badge value={n.status} /> }]} />}
        {tab === 'vacancy' && <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{['G', 'F1', 'F2', 'F3'].map(fl => <div key={fl} className="rounded-ctl border border-line p-2"><h3 className="mb-1 font-display text-[17px]">{T.floor} {fl}</h3>{units.filter(u => u.floor === fl).map(u => { const l = leaseRows.find(x => x.rentalUnit === u.rentalUnit); const dep = l && depositRows.find(d => d.lease === l.contract); return (
          <div key={u.rentalUnit} className={`mb-1 rounded-[7px] px-2 py-1 text-xs ${u.occupancy === ST.Vacant ? 'border border-dashed border-bad/50 text-bad' : u.occupancy === ST.FitOut ? 'bg-warn/15' : 'bg-peach'}`}>
            <b>{u.rentalUnit}</b> · {num(u.areaSqFt)} · {l ? brand(l.tenant) : T.vacant}{u.occupancy === ST.FitOut && <> · <button type="button" className="font-semibold text-primary" onClick={() => fitout(u.rentalUnit)}>{T.handover}</button></>}{dep && dep.received < dep.amount ? <span className="text-bad"> · {T.deposit} {lakh(dep.amount - dep.received)}</span> : null}
          </div>) })}</div>)}</div>}
      </Card>
    </>
  )
}
