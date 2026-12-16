import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { S } from '../../strings'
import { unitRows } from '../../data/unit'
import { leadRows } from '../../data/lead'
import { custRows } from '../../data/cust'
import { bookingRows, type Booking as BookingRow } from '../../data/booking'
import { agreementRows } from '../../data/agreement'
import { payplanRows } from '../../data/payplan'
import { schemeRows } from '../../data/scheme'
import { brokerRows } from '../../data/broker'
import { oppRows } from '../../data/opp'
import { approvalRows } from '../../data/approval'
import { addDoc, audit, commit, session, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { nextNumber, runGuards, type CheckResult } from '../../lib/rules'
import { costSheet, isVilla, planOf, postReceipt, raiseDemand } from '../../lib/realestate'
import { api } from '../../lib/api'
import { fill, lakh, money, num, today } from '../../lib/format'
import { Badge, Button, Card, Field, FormGrid, Input, RuleBox, Select, Steps, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ROLE, ST } from '../../data/codes'

export function Booking() {
  useStore()
  const T = S.book; const [qp] = useSearchParams()
  const leads = leadRows.filter(l => (l.stage === ST.Negotiation || l.stage === ST.SiteVisitDone) && inProject(l.projectInterest))
  const units = unitRows.filter(u => (u.status === ST.Available || u.status === ST.Hold) && inProject(u.project))
  const [lead, setLead] = useState('')
  const [f, setF] = useState({ name: '', co: '', pan: '', mobile: '', residency: ST.Resident as string, bank: ST.Dash as string, unit: qp.get('unit') ?? '', plan: '', scheme: '', disc: '0', broker: '' })
  const [res, setRes] = useState<CheckResult[]>([])
  const [done, setDone] = useState<BookingRow | null>(null)
  const set = (k: keyof typeof f, v: string) => { setF(p => ({ ...p, [k]: v })); setRes([]) }
  const u = unitRows.find(x => x.unit === f.unit)
  const plans = payplanRows.filter(p => u && p.project === u.project)
  const plan = f.plan && plans.some(p => p.plan === f.plan) ? f.plan : plans[0]?.plan ?? ''
  const pp = payplanRows.find(p => p.plan === plan)
  const discPct = Number(f.disc) + (pp?.discountForPlan ?? 0)
  const cs = useMemo(() => (u ? costSheet(u, discPct, f.scheme) : null), [u, discPct, f.scheme])
  const pickLead = (id: string) => { setLead(id); const l = leadRows.find(x => x.leadId === id); if (l) setF(p => ({ ...p, name: l.name, mobile: l.mobile })) }
  const check = () => {
    if (!f.name || !f.pan || !f.mobile || !u) { toast(T.missing, 'bad'); return null }
    const r = [...runGuards('unit', 'book', u, { lead }), ...runGuards('booking', 'book', { unit: u.unit }, { discountPct: Number(f.disc), pan: f.pan, unit: u.unit, lead }), ...runGuards('booking', 'quote', {}, { villa: isVilla(u) })]
    setRes(r); commit(); return r
  }
  const book = () => {
    const r = check(); if (!r || !u || !cs) return
    if (r.some(x => x.ok === false)) return
    const disc = r.find(x => x.ok === 'warn' && x.id === 'R-SD-03')
    if (disc) {
      const id = 'WF' + (70100 + approvalRows.length)
      approvalRows.unshift({ id, m: 'SD', type: ST.DiscountOnUnitPrice, doc: u.unit, what: `${f.name} – ${f.disc}% on basic (${lakh(cs.discount)})`, amt: Math.round(cs.discount), role: Number(f.disc) > 3 ? ROLE.MD : ROLE.SalesHead, age: 0, rule: 'R-SD-03', st: ST.Pending, maker: session.role })
      commit(); toast(fill(T.sentApproval, { id, role: Number(f.disc) > 3 ? ROLE.MD : ROLE.SalesHead }), 'warn'); return
    }
    const c = { customer: nextNumber('cust'), name: f.name, coApplicant: f.co, pan: f.pan, aadhaarMasked: '', mobile: f.mobile, eMail: '', residency: f.residency, gstinB2b: '', homeLoanBank: f.bank, status: ST.Active, createdBy: session.role, createdOn: today(), changedOn: today() }
    custRows.unshift(c)
    const b: BookingRow = { salesOrder: nextNumber('booking'), customer: c.customer, unit: u.unit, project: u.project, bookingDate: today(), paymentPlan: plan, broker: f.broker, scheme: f.scheme, basicSaleValue: Math.round(cs.basic), plc: Math.round(cs.plc), parking: Math.round(cs.parking), otherCharges: Math.round(cs.other), discount: Math.round(cs.discount), agreementValue: Math.round(cs.agreementValue), gstRate: cs.gstPct, gst: Math.round(cs.gst), totalConsideration: Math.round(cs.total), billed: 0, received: 0, overdue: 0, interestDue: 0, agreementStatus: ST.NotExecuted, loanStatus: f.bank === ST.Dash ? ST.Dash : ST.Sanctioned, dunningLevel: ST.Dash, status: ST.Booked, createdBy: session.role, createdOn: today(), changedOn: today() }
    bookingRows.unshift(b); u.status = ST.Booked; u.holdTill = ''; u.changedOn = today()
    const d = raiseDemand(b, 1); const rc = d ? postReceipt(b, d.total, ST.RTGS) : null
    const l = leadRows.find(x => x.leadId === lead); if (l) { l.stage = ST.Booked; l.lastActivity = today() }
    const o = oppRows.find(x => x.lead === lead); if (o) { o.stage = ST.Won; o.unit = u.unit }
    const sc = schemeRows.find(s => s.scheme === f.scheme); if (sc) sc.used++
    api.syncOrderToErp(b.salesOrder)
    addDoc(S.docType.booking, b.salesOrder, u.unit, `${f.name} · ${lakh(b.totalConsideration)}`, 'SD'); if (rc) addDoc(S.docType.receipt, rc.receipt.receipt, b.salesOrder, money(rc.receipt.amount), 'FI'); addDoc(S.docType.allotment, 'ALT-' + b.salesOrder.slice(2), b.salesOrder, u.unit, 'SD')
    setDone(b); commit(); toast(fill(T.booked, { so: b.salesOrder, rc: rc?.receipt.receipt ?? '' }))
  }
  const execute = (b: BookingRow) => {
    const no = nextNumber('agreement')
    agreementRows.unshift({ agreement: no, salesOrder: b.salesOrder, type: isVilla(unitRows.find(x => x.unit === b.unit)!) ? ST.SubLeaseDeed : ST.AgreementForSale, collectedBeforeAgreement: Math.round(b.received / b.totalConsideration * 1000) / 10, executedOn: today(), registeredOn: '', stampDuty: 0, status: ST.Executed, createdBy: session.role, createdOn: today(), changedOn: today() })
    b.agreementStatus = ST.Executed; b.status = ST.AgreementDone; audit(T.agreementBtn, b.salesOrder); addDoc(S.docType.agreement, no, b.salesOrder, b.unit, 'SD'); commit(); toast(fill(T.agreementDone, { no }))
  }
  const pendingAgr = bookingRows.filter(b => b.agreementStatus === ST.NotExecuted && b.status === ST.Booked && inProject(b.project))
  const step = done ? 4 : res.length ? 3 : u ? 2 : f.name ? 1 : 0
  return (
    <>
      <WorkbenchHeader wb="booking" />
      <Steps current={step} steps={[T.step1, T.step2, T.step3, T.step4, T.step5].map((l, i) => ({ label: l, done: i < step }))} />
      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <Card title={`${T.step1} · ${T.step2}`}>
          <FormGrid>
            <Field label={T.fromLead}><Select value={lead} onChange={e => pickLead(e.target.value)} options={[{ value: '', label: T.newBuyer }, ...leads.map(l => ({ value: l.leadId, label: `${l.leadId} · ${l.name} · ${l.configuration}` }))]} /></Field>
            <Field label={T.name}><Input value={f.name} onChange={e => set('name', e.target.value)} /></Field>
            <Field label={T.coApplicant}><Input value={f.co} onChange={e => set('co', e.target.value)} /></Field>
            <Field label={T.pan}><Input value={f.pan} onChange={e => set('pan', e.target.value.toUpperCase())} maxLength={10} /></Field>
            <Field label={T.mobile}><Input value={f.mobile} onChange={e => set('mobile', e.target.value)} /></Field>
            <Field label={T.residency}><Select value={f.residency} onChange={e => set('residency', e.target.value)} options={[ST.Resident, ST.NRI]} /></Field>
            <Field label={T.loanBank}><Select value={f.bank} onChange={e => set('bank', e.target.value)} options={[ST.Dash, ST.HDFCBank, ST.SBI, ST.ICICIBank, ST.AxisBank]} /></Field>
            <Field label={T.unit}><Select value={f.unit} onChange={e => set('unit', e.target.value)} options={[{ value: '', label: '—' }, ...units.map(x => ({ value: x.unit, label: `${x.unit} · ${x.type} · ${x.facing}${x.status === ST.Hold ? ' · ' + ST.Hold : ''}` }))]} /></Field>
            <Field label={T.plan}><Select value={plan} onChange={e => set('plan', e.target.value)} options={plans.map(p => ({ value: p.plan, label: `${p.plan} · ${p.type}${p.discountForPlan ? ` (−${p.discountForPlan}%)` : ''}` }))} /></Field>
            <Field label={T.scheme}><Select value={f.scheme} onChange={e => set('scheme', e.target.value)} options={[{ value: '', label: T.noScheme }, ...schemeRows.filter(s => u && s.project === u.project && s.status === ST.Active).map(s => ({ value: s.scheme, label: `${s.scheme} · ${s.description}` }))]} /></Field>
            <Field label={T.discount}><Input type="number" step="0.5" min="0" value={f.disc} onChange={e => set('disc', e.target.value)} /></Field>
            <Field label={T.broker}><Select value={f.broker} onChange={e => set('broker', e.target.value)} options={[{ value: '', label: T.direct }, ...brokerRows.filter(b => b.status === ST.Active).map(b => ({ value: b.broker, label: `${b.name} (${b.commission}%)` }))]} /></Field>
          </FormGrid>
        </Card>
        <Card title={T.step3} right={u && <Badge value={u.status} />}>
          {!cs || !u ? <p className="text-subtle">—</p> : <>
            {[[T.basic, cs.basic], [T.plc, cs.plc], [T.parking, cs.parking], [T.other, cs.other], [T.less, -cs.discount]].map(([l, v]) => <div key={String(l)} className="flex justify-between py-0.5 text-[13px]"><span>{l}</span><span className="tabular-nums">{money(v)}</span></div>)}
            <div className="mt-1 flex justify-between border-t border-line pt-1 font-semibold"><span>{T.agreement}</span><span className="tabular-nums">{money(cs.agreementValue)}</span></div>
            <div className="flex justify-between text-[13px]"><span>{fill(T.gst, { p: cs.gstPct })}</span><span className="tabular-nums">{money(cs.gst)}</span></div>
            <div className="my-2 flex items-baseline justify-between rounded-ctl bg-nav px-3 py-2 text-nav-ink"><span className="text-xs uppercase tracking-[0.14em] text-nav-subtle">{T.total}</span><span className="font-display text-[26px] font-semibold text-gold">{money(cs.total)}</span></div>
            <div className="flex justify-between text-[13px] text-subtle"><span>{T.perSqft}</span><span>{money(cs.agreementValue / u.superAreaSqFt)}</span></div>
            <div className="flex justify-between text-[13px] text-subtle"><span>{T.ifms}</span><span>{money(cs.ifms)}</span></div>
            <div className="flex justify-between text-[13px] font-semibold"><span>{T.bookingAmt}</span><span>{money(cs.bookingAmount * (1 + cs.gstPct / 100))}</span></div>
            <p className="mt-1 text-xs text-subtle">{T.tdsNote}</p>
            <div className="mt-2">{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</div>
            <div className="mt-2 flex flex-wrap gap-2"><Button onClick={check}>{T.checks}</Button><Button variant="primary" disabled={!!done && done.unit === u.unit} onClick={book}>{res.some(r => r.ok === 'warn' && r.id === 'R-SD-03') ? T.needApproval : T.bookNow}</Button></div>
          </>}
        </Card>
      </div>
      {done && <Card className="mt-3" title={fill(T.after, { so: done.salesOrder })} right={<Badge value={done.agreementStatus} />}>
        <Table rows={planOf(done.paymentPlan)} columns={[{ key: 's', label: '#', render: l => l.seq }, { key: 'm', label: T.milestone, render: l => l.milestone }, { key: 'd', label: T.due, numeric: true, render: l => `${l.due}%` }, { key: 'a', label: T.amount, numeric: true, render: l => money(done.agreementValue * l.due / 100 * (1 + done.gstRate / 100)) }]} />
        <div className="mt-2 flex flex-wrap gap-2">{done.agreementStatus === ST.NotExecuted && <Button variant="primary" onClick={() => execute(done)}>{T.agreementBtn}</Button>}<Link className="text-[13px] font-medium text-primary" to="/w/print">{T.allotment}</Link></div>
      </Card>}
      {pendingAgr.length > 0 && <Card className="mt-3" title={T.agreementBtn}><Table rows={pendingAgr} columns={[
        { key: 's', label: S.dem.so, render: b => <b>{b.salesOrder}</b> }, { key: 'u', label: S.dem.unit, render: b => b.unit }, { key: 'c', label: S.dem.cust, render: b => custRows.find(c => c.customer === b.customer)?.name ?? b.customer },
        { key: 'v', label: T.agreement, numeric: true, render: b => lakh(b.agreementValue) }, { key: 'r', label: S.col.received, numeric: true, render: b => `${num(b.received / b.totalConsideration * 100)}%` },
        { key: 'x', label: '', render: b => <Button size="sm" onClick={() => execute(b)}>{T.agreementBtn}</Button> }]} /></Card>}
    </>
  )
}
