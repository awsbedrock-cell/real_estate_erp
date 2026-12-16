import { useState } from 'react'
import { S } from '../../strings'
import { bookingRows, type Booking } from '../../data/booking'
import { custRows } from '../../data/cust'
import { demandRows } from '../../data/demand'
import { rcptRows, type Receipt } from '../../data/rcpt'
import { interestRows } from '../../data/interest'
import { dunningRows } from '../../data/dunning'
import { approvalRows } from '../../data/approval'
import { addDoc, audit, commit, session, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { formulas, nextNumber, runGuards, type CheckResult } from '../../lib/rules'
import { ACTIVE_BOOKING, postReceipt, recalcBooking } from '../../lib/realestate'
import { api } from '../../lib/api'
import { daysBetween, fill, lakh, money, num, sum, today } from '../../lib/format'
import { Badge, Button, Card, Field, Grid, HBars, Input, Modal, RuleBox, Select, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ROLE, ST } from '../../data/codes'

const name = (c: string) => custRows.find(x => x.customer === c)?.name ?? c
export function Collections() {
  useStore()
  const T = S.col; const t = today()
  const bks = bookingRows.filter(b => ACTIVE_BOOKING.has(b.status) && inProject(b.project))
  const sos = new Set(bks.map(b => b.salesOrder))
  const ds = demandRows.filter(d => sos.has(d.salesOrder) && d.status !== ST.Reversed)
  const billed = sum(ds, d => d.total); const recd = sum(ds, d => d.received)
  const od = ds.filter(d => d.balance > 0 && d.dueDate < t)
  const age = (d: typeof od[number]) => daysBetween(d.dueDate, t)
  const buckets = [[1, 30], [31, 60], [61, 90], [91, 9999]].map(([a, b], i) => ({ label: T.buckets[i], value: sum(od.filter(d => age(d) >= a && age(d) <= b), d => d.balance), tone: (i > 1 ? 'bad' : 'warn') as 'bad' | 'warn' }))
  const posted = rcptRows.filter(r => r.status === ST.Posted && sos.has(r.salesOrder))
  const overdue = bks.filter(b => b.overdue > 0).sort((a, b) => b.overdue - a.overdue)
  const maxAge = (b: Booking) => Math.max(0, ...demandRows.filter(d => d.salesOrder === b.salesOrder && d.balance > 0 && d.dueDate < t).map(age))
  const [rc, setRc] = useState<Booking | null>(null); const [amt, setAmt] = useState(''); const [mode, setMode] = useState<string>(ST.VANVirtualAccount)
  const [res, setRes] = useState<CheckResult[]>([])
  const [map, setMap] = useState<Record<string, string>>({})
  const openRc = (b: Booking) => { setRc(b); setAmt(String(b.overdue)); setRes([]) }
  const post = () => {
    if (!rc || !Number(amt)) return
    const r = postReceipt(rc, Number(amt), mode); api.vanCollection(r.receipt.receipt); setRes(r.checks)
    addDoc(S.docType.receipt, r.receipt.receipt, rc.salesOrder, money(r.receipt.amount), 'FI'); commit()
    toast(fill(T.posted, { rc: r.receipt.receipt, tds: money(r.tds), esc: money(r.escrow) })); if (r.excess > 0) toast(fill(T.excess, { amt: money(r.excess) }), 'warn')
  }
  const dun = (b: Booking) => {
    const r = runGuards('dunning', 'escalate', {}, { daysOverdue: maxAge(b) }); const g = r[0]; if (g.ok === false) { toast(g.msg, 'bad'); return }
    const lv = maxAge(b) >= 90 ? 'L4' : maxAge(b) >= 60 ? 'L3' : maxAge(b) >= 30 ? 'L2' : 'L1'
    const ip = formulas('interest', { principal: Math.round(b.overdue / (1 + b.gstRate / 100)), days: maxAge(b) })
    const no = nextNumber('dunning')
    dunningRows.unshift({ dunning: no, salesOrder: b.salesOrder, level: lv, overdue: b.overdue, interestShown: Math.round(ip.interest + ip.gstOnInterest), sentVia: lv === 'L4' ? ST.CourierPlusEMail : ST.EMailPlusWhatsApp, sentOn: today(), approvalL4: lv === 'L4' ? ST.Pending : ST.Dash, status: lv === 'L4' ? ST.PendingApproval : ST.Sent, createdBy: session.role, createdOn: today(), changedOn: today() })
    if (lv === 'L4') { approvalRows.unshift({ id: 'WF' + (70100 + approvalRows.length), m: 'SD', type: ST.DunningLevel4, doc: b.salesOrder, what: `${name(b.customer)} – ${maxAge(b)} days, ${lakh(b.overdue)}`, amt: b.overdue, role: ROLE.SalesHead, age: 0, rule: 'R-SD-12', st: ST.Pending, maker: session.role }); toast(fill(T.dunApproval, { so: b.salesOrder }), 'warn') }
    else { api.sendWhatsApp(no); toast(fill(T.dunSent, { lv, so: b.salesOrder })) }
    b.dunningLevel = lv; addDoc(S.docType.dunning, no, b.salesOrder, lv, 'FI'); commit()
  }
  const waive = (b: Booking) => {
    const items = interestRows.filter(i => i.salesOrder === b.salesOrder && (i.status === ST.Calculated || i.status === ST.Billed)); const total = sum(items, i => i.interest + i.gstOnInterest); if (!total) return
    const r = runGuards('interest', 'waive', { createdBy: '' }, { amount: total }); const bad = r.find(x => x.ok === false)
    if (bad) { const role = total > 100000 ? ROLE.CFO : ROLE.SalesHead; items.forEach(i => { i.status = ST.WaiverPending; i.waiverRequested = i.interest; i.waiverApprover = role }); approvalRows.unshift({ id: 'WF' + (70100 + approvalRows.length), m: 'SD', type: ST.InterestWaiver, doc: b.salesOrder, what: fill(T.waiveAsk, { amt: money(total), so: b.salesOrder }), amt: total, role, age: 0, rule: 'R-SD-11', st: ST.Pending, maker: session.role }); commit(); toast(fill(T.waiveRouted, { so: b.salesOrder, role }), 'warn'); return }
    items.forEach(i => { i.status = ST.Waived; i.waiverRequested = i.interest }); recalcBooking(b); audit(T.waive, b.salesOrder, money(total)); addDoc(S.docType.waiver, 'WV-' + b.salesOrder.slice(2), b.salesOrder, money(total), 'SD'); commit(); toast(fill(T.waiveDone, { so: b.salesOrder }))
  }
  const unid = rcptRows.filter(r => r.status === ST.Unidentified)
  const mapRc = (r: Receipt) => {
    const b = bookingRows.find(x => x.salesOrder === map[r.receipt]); if (!b) return
    const g = runGuards('rcpt', 'post', { customer: b.customer }, { consideration: b.agreementValue, exGst: 0, net: r.amount })
    r.status = ST.Reversed; const p = postReceipt(b, r.amount, r.mode); p.receipt.utrChequeNo = r.utrChequeNo
    setRes(g); addDoc(S.docType.receipt, p.receipt.receipt, b.salesOrder, money(r.amount), 'FI'); commit(); toast(fill(T.mapped, { rc: p.receipt.receipt, so: b.salesOrder }))
  }
  return (
    <>
      <WorkbenchHeader wb="collect" />
      <Grid cols={4}>
        <StatCard label={T.billed} value={lakh(billed)} /><StatCard label={T.received} value={lakh(recd)} tone="up" />
        <StatCard label={T.overdue} value={lakh(sum(od, d => d.balance))} tone="dn" hint={`${od.length} ${S.docType.invoice.toLowerCase()}s`} />
        <StatCard label={T.efficiency} value={`${num(Math.round(recd / Math.max(1, billed) * 1000) / 10)}%`} hint={`${T.escrow}: ${lakh(sum(posted, r => r.escrowRera70))}`} />
      </Grid>
      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <Card title={T.ageing}><HBars items={buckets} format={v => lakh(v)} /></Card>
        <Card title={T.list}><Table rows={overdue} maxHeight="380px" columns={[
          { key: 's', label: T.so, render: b => <b>{b.salesOrder}</b> }, { key: 'c', label: T.cust, render: b => name(b.customer) }, { key: 'u', label: T.unit, nowrap: true, render: b => b.unit },
          { key: 'o', label: T.overdue, numeric: true, render: b => lakh(b.overdue) }, { key: 'd', label: T.days, numeric: true, render: b => maxAge(b) },
          { key: 'l', label: T.level, render: b => <Badge value={b.dunningLevel} tone={b.dunningLevel === 'L4' ? 'bad' : b.dunningLevel === ST.Dash ? 'mute' : 'warn'} /> }, { key: 'i', label: T.interest, numeric: true, render: b => money(b.interestDue) },
          { key: 'x', label: '', nowrap: true, render: b => <span className="flex gap-1"><Button size="sm" variant="primary" onClick={() => openRc(b)}>{T.receipt}</Button><Button size="sm" onClick={() => dun(b)}>{T.dun}</Button><Button size="sm" onClick={() => waive(b)} disabled={!b.interestDue}>{T.waive}</Button></span> }]} /></Card>
      </div>
      {res.length > 0 && <Card className="mt-3">{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</Card>}
      <Card className="mt-3" title={T.unidentified}><Table rows={unid} empty="—" columns={[
        { key: 'r', label: S.docType.receipt, render: r => <b>{r.receipt}</b> }, { key: 'd', label: T.date, render: r => r.receiptDate }, { key: 'u', label: T.utr, render: r => r.utrChequeNo }, { key: 'a', label: S.book.amount, numeric: true, render: r => money(r.amount) },
        { key: 'm', label: T.mapTo, render: r => <Select value={map[r.receipt] ?? ''} onChange={e => setMap(m => ({ ...m, [r.receipt]: e.target.value }))} options={[{ value: '', label: '—' }, ...overdue.slice(0, 15).map(b => ({ value: b.salesOrder, label: `${b.salesOrder} · ${name(b.customer)} · ${lakh(b.overdue)}` }))]} /> },
        { key: 'x', label: '', render: r => <Button size="sm" disabled={!map[r.receipt]} onClick={() => mapRc(r)}>{T.mapTo}</Button> }]} /></Card>
      <Modal open={!!rc} onClose={() => setRc(null)} title={rc ? fill(T.title, { so: rc.salesOrder }) : ''} actions={<><Button onClick={() => setRc(null)}>{S.client.cancel}</Button><Button variant="primary" onClick={() => { post(); setRc(null) }}>{T.post}</Button></>}>
        {rc && <><p className="mb-2 text-subtle">{name(rc.customer)} · {rc.unit} · {fill(T.dueNow, { amt: money(rc.overdue) })}</p>
          <div className="grid grid-cols-2 gap-3"><Field label={T.amount}><Input type="number" value={amt} onChange={e => setAmt(e.target.value)} /></Field>
            <Field label={T.mode}><Select value={mode} onChange={e => setMode(e.target.value)} options={[ST.VANVirtualAccount, ST.RTGS, ST.Cheque, ST.HomeLoanDisbursement, ST.UPI]} /></Field></div>
          <h3 className="mt-3">{T.interestTitle}</h3>
          <Table rows={interestRows.filter(i => i.salesOrder === rc.salesOrder && i.status !== ST.Paid)} empty="—" columns={[{ key: 'i', label: S.docType.invoice, render: i => i.invoice }, { key: 'd', label: T.days, numeric: true, render: i => i.daysLate }, { key: 'a', label: S.book.amount, numeric: true, render: i => money(i.interest + i.gstOnInterest) }, { key: 's', label: '', render: i => <Badge value={i.status} /> }]} />
        </>}
      </Modal>
    </>
  )
}
