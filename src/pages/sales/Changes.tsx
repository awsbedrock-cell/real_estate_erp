import { useState } from 'react'
import { S } from '../../strings'
import { cancelRows, type Cancellation } from '../../data/cancel'
import { chgRows, type ChangeRequest } from '../../data/chg'
import { bookingRows } from '../../data/booking'
import { custRows } from '../../data/cust'
import { demandRows } from '../../data/demand'
import { cnoteRows } from '../../data/cnote'
import { brokerageRows } from '../../data/brokerage'
import { interestRows } from '../../data/interest'
import { addDoc, audit, commit, session, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { formulas, nextNumber, runGuards, type CheckResult } from '../../lib/rules'
import { ACTIVE_BOOKING, recalcBooking, unitOf } from '../../lib/realestate'
import { fill, lakh, money, num, sum, today } from '../../lib/format'
import { Badge, Button, Card, Field, FormGrid, Input, RuleBox, Select, Table, Tabs } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

type K = 'cancel' | 'area' | 'transfer' | 'shift' | 'new'
const name = (so: string) => { const b = bookingRows.find(x => x.salesOrder === so); return custRows.find(c => c.customer === b?.customer)?.name ?? '' }
export function Changes() {
  useStore()
  const T = S.chg
  const [tab, setTab] = useState<K>('cancel')
  const [res, setRes] = useState<CheckResult[]>([])
  const [consent, setConsent] = useState<Record<string, boolean>>({})
  const [nf, setNf] = useState({ so: '', type: ST.NameAddition as string, val: '', area: '' })
  const pend = cancelRows.filter(c => c.status === ST.Requested)
  const calc = (c: Cancellation) => {
    const b = bookingRows.find(x => x.salesOrder === c.salesOrder)!
    const br = brokerageRows.find(x => x.salesOrder === c.salesOrder && x.status === ST.Paid)
    const intr = sum(interestRows.filter(i => i.salesOrder === c.salesOrder && i.status !== ST.Paid && i.status !== ST.Waived), i => i.interest + i.gstOnInterest)
    const f = formulas('cancel', { agreementValue: b.agreementValue, received: b.received, brokerage: br ? br.amount : 0, interest: intr })
    const gstRev = Math.round(sum(demandRows.filter(d => d.salesOrder === c.salesOrder), d => d.received / (1 + b.gstRate / 100) * b.gstRate / 100))
    return { b, f, br, intr, gstRev }
  }
  const approveCancel = (c: Cancellation) => {
    const { b, f, br, intr, gstRev } = calc(c)
    c.forfeiture = Math.round(f.forfeiture); c.brokerageRecovery = br ? br.amount : 0; c.interestRecovery = intr; c.gstReversalCreditNote = gstRev; c.refund = Math.round(f.refund)
    const r = runGuards('cancel', 'approve', c, { maker: c.createdBy }); setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    c.status = ST.Approved; c.approver = session.role; b.status = ST.Cancelled
    const cn = nextNumber('cnote'); cnoteRows.unshift({ note: cn, type: ST.CreditNote, salesOrder: b.salesOrder, reason: ST.Cancellation, taxable: Math.round(gstRev / (b.gstRate / 100)), gst: gstRev, status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() })
    if (br) br.status = ST.ClawedBack
    demandRows.filter(d => d.salesOrder === b.salesOrder && d.balance > 0).forEach(d => { d.status = ST.Reversed; d.balance = 0 })
    const u = unitOf(b.unit); if (u) { u.status = ST.Available; u.changedOn = today() }
    addDoc(S.docType.creditNote, cn, b.salesOrder, money(gstRev), 'SD'); addDoc(S.docType.refund, 'RF-' + c.cancellation, b.salesOrder, money(c.refund), 'FI'); commit()
    toast(fill(T.approved, { so: b.salesOrder, cn, amt: money(c.refund), unit: b.unit }))
  }
  const areaInfo = (r: ChangeRequest) => {
    const b = bookingRows.find(x => x.salesOrder === r.salesOrder)!; const u = unitOf(b.unit)!
    const newArea = Number(String(r.newValue).match(/\d+/)?.[0] ?? u.superAreaSqFt); const rate = b.basicSaleValue / u.superAreaSqFt
    return { b, u, newArea, rate, f: formulas('chg', { newArea, oldArea: u.superAreaSqFt, rate, oldValue: b.basicSaleValue }) }
  }
  const approveReq = (r: ChangeRequest) => {
    const x: Record<string, string | number | boolean> = { consent: !!consent[r.request] }
    if (r.type === ST.AreaChange) x.changePct = areaInfo(r).f.changePct
    const g = runGuards('chg', 'approve', r, x); setRes(g); if (g.some(y => y.ok === false)) { commit(); return }
    if (r.type === ST.AreaChange) {
      const { b, u, newArea, f } = areaInfo(r); const delta = Math.round(f.delta); const billedPct = sum(demandRows.filter(d => d.salesOrder === b.salesOrder), d => d.taxable) / b.agreementValue
      u.superAreaSqFt = newArea; b.basicSaleValue += delta; b.agreementValue += delta; b.gst = Math.round(b.agreementValue * b.gstRate / 100); b.totalConsideration = b.agreementValue + b.gst
      const dn = nextNumber('cnote'); cnoteRows.unshift({ note: dn, type: delta >= 0 ? ST.DebitNote : ST.CreditNote, salesOrder: b.salesOrder, reason: delta >= 0 ? ST.AreaIncrease : ST.AreaDecrease, taxable: Math.round(Math.abs(delta) * billedPct), gst: Math.round(Math.abs(delta) * billedPct * b.gstRate / 100), status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() })
      recalcBooking(b); addDoc(S.docType.creditNote, dn, b.salesOrder, `${T.debitNote} · ${money(Math.abs(delta) * billedPct)}`, 'SD')
    }
    if (r.type === ST.TransferOfOwnership) { const b = bookingRows.find(y => y.salesOrder === r.salesOrder)!; const nc = nextNumber('cust'); custRows.unshift({ ...custRows.find(c => c.customer === b.customer)!, customer: nc, name: String(r.newValue), createdOn: today(), changedOn: today() }); b.customer = nc }
    r.status = ST.Approved; audit(T.approveReq, r.request, r.type); addDoc(S.docType.change, r.request, r.salesOrder, r.type, 'SD'); commit(); toast(fill(T.done, { req: r.request }))
  }
  const create = () => {
    if (!nf.so) { toast(T.pick, 'bad'); return }
    const b = bookingRows.find(x => x.salesOrder === nf.so)!; const u = unitOf(b.unit)!
    const req = nextNumber('chg'); const isArea = nf.type === ST.AreaChange
    chgRows.unshift({ request: req, salesOrder: nf.so, type: nf.type, oldValue: isArea ? `${u.superAreaSqFt} sq.ft.` : b.customer, newValue: isArea ? `${nf.area} sq.ft.` : nf.val, valueImpact: isArea ? Math.round((Number(nf.area) - u.superAreaSqFt) * b.basicSaleValue / u.superAreaSqFt) : 0, charges: isArea ? 0 : 25000, status: ST.Requested, createdBy: session.role, createdOn: today(), changedOn: today() })
    commit(); toast(fill(T.created, { req })); setTab(isArea ? 'area' : nf.type === ST.UnitShifting ? 'shift' : 'transfer')
  }
  const reqs = (types: string[]) => chgRows.filter(r => types.includes(r.type) && inProject(bookingRows.find(b => b.salesOrder === r.salesOrder)?.project))
  const reqTable = (rows: ChangeRequest[], area = false) => <Table rows={rows} columns={[
    { key: 'r', label: T.request, render: r => <b>{r.request}</b> }, { key: 's', label: T.so, render: r => r.salesOrder }, { key: 'c', label: T.cust, render: r => name(r.salesOrder) }, { key: 't', label: T.type, render: r => r.type },
    { key: 'o', label: T.old, render: r => r.oldValue }, { key: 'n', label: T.newV, render: r => r.newValue },
    ...(area ? [{ key: 'p', label: T.changePct, numeric: true, render: (r: ChangeRequest) => `${num(Math.round(areaInfo(r).f.changePct * 10) / 10)}%` }, { key: 'i', label: T.impact, numeric: true, render: (r: ChangeRequest) => money(areaInfo(r).f.delta) },
      { key: 'k', label: T.consent, render: (r: ChangeRequest) => <input type="checkbox" checked={!!consent[r.request]} onChange={e => setConsent(c => ({ ...c, [r.request]: e.target.checked }))} className="!min-h-0" /> }] : [{ key: 'h', label: T.charges, numeric: true, render: (r: ChangeRequest) => money(r.charges) }]),
    { key: 'st', label: '', render: r => <Badge value={r.status} /> },
    { key: 'x', label: '', render: r => r.status === ST.Requested ? <Button size="sm" variant="primary" onClick={() => approveReq(r)}>{T.approveReq}</Button> : null }]} />
  return (
    <>
      <WorkbenchHeader wb="changes" />
      <Card>
        <Tabs tabs={(Object.keys(T.tabs) as K[]).map(k => ({ key: k, label: T.tabs[k] }))} value={tab} onChange={k => { setTab(k); setRes([]) }} />
        {tab === 'cancel' && (pend.length ? pend.map(c => { const { b, f, br, intr, gstRev } = calc(c); return (
          <div key={c.cancellation} className="mb-3 grid gap-3 rounded-ctl border border-line p-3 lg:grid-cols-[1fr_1fr]">
            <div><h3>{c.cancellation} · {b.salesOrder} · {b.unit}</h3><p className="text-subtle">{name(b.salesOrder)} · {c.reason} · <Badge value={b.dunningLevel} /></p>
              <div className="mt-2 text-[13px]">{[[T.received, b.received], [T.forfeit, -f.forfeiture], [T.brokerage, -(br ? br.amount : 0)], [T.interest, -intr]].map(([l, v]) => <div key={String(l)} className="flex justify-between"><span>{l}</span><span className="tabular-nums">{money(v)}</span></div>)}
                <div className="mt-1 flex justify-between border-t border-line pt-1 font-semibold"><span>{T.refund}</span><span>{money(f.refund)}</span></div>
                <div className="flex justify-between text-subtle"><span>{T.gstRev}</span><span>{money(gstRev)}</span></div></div></div>
            <div className="flex flex-col justify-between gap-2"><div>{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</div><Button variant="primary" onClick={() => approveCancel(c)}>{T.approve}</Button></div>
          </div>) }) : <p className="text-subtle">{T.noPending}</p>)}
        {tab === 'cancel' && <Table rows={cancelRows.filter(c => c.status !== ST.Requested)} columns={[{ key: 'c', label: T.request, render: c => c.cancellation }, { key: 's', label: T.so, render: c => c.salesOrder }, { key: 'r', label: T.type, render: c => c.reason }, { key: 'f', label: T.forfeit, numeric: true, render: c => lakh(c.forfeiture) }, { key: 'p', label: T.refund, numeric: true, render: c => lakh(c.refund) }, { key: 'st', label: '', render: c => <Badge value={c.status} /> }]} />}
        {tab === 'area' && reqTable(reqs([ST.AreaChange]), true)}
        {tab === 'transfer' && reqTable(reqs([ST.TransferOfOwnership, ST.NameAddition, ST.NameDeletion, ST.Nomination]))}
        {tab === 'shift' && reqTable(reqs([ST.UnitShifting, ST.PaymentPlanChange]))}
        {tab === 'new' && <><FormGrid>
          <Field label={T.so}><Select value={nf.so} onChange={e => setNf(p => ({ ...p, so: e.target.value }))} options={[{ value: '', label: '—' }, ...bookingRows.filter(b => ACTIVE_BOOKING.has(b.status) && inProject(b.project)).slice(0, 80).map(b => ({ value: b.salesOrder, label: `${b.salesOrder} · ${b.unit} · ${name(b.salesOrder)}` }))]} /></Field>
          <Field label={T.reqType}><Select value={nf.type} onChange={e => setNf(p => ({ ...p, type: e.target.value }))} options={[ST.AreaChange, ST.NameAddition, ST.NameDeletion, ST.TransferOfOwnership, ST.UnitShifting, ST.Nomination, ST.PaymentPlanChange]} /></Field>
          {nf.type === ST.AreaChange ? <Field label={T.newArea}><Input type="number" value={nf.area} onChange={e => setNf(p => ({ ...p, area: e.target.value }))} /></Field> : <Field label={T.newValue}><Input value={nf.val} onChange={e => setNf(p => ({ ...p, val: e.target.value }))} /></Field>}
        </FormGrid><Button className="mt-3" variant="primary" onClick={create}>{T.create}</Button></>}
        {tab !== 'cancel' && res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
      </Card>
    </>
  )
}
