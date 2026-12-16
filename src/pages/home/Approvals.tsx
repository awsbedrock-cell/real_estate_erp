import { useState } from 'react'
import { S } from '../../strings'
import { approvalRows, type Approval } from '../../data/approval'
import { apinvRows } from '../../data/apinv'
import { payrunRows } from '../../data/payrun'
import { interestRows } from '../../data/interest'
import { dunningRows } from '../../data/dunning'
import { budsupRows } from '../../data/budsup'
import { wbsRows } from '../../data/wbs'
import { poRows } from '../../data/po'
import { bookingRows } from '../../data/booking'
import { recalcBooking } from '../../lib/realestate'
import { audit, commit, session, toast, useStore } from '../../store/session'
import { runGuards } from '../../lib/rules'
import { fill, money, today } from '../../lib/format'
import { api } from '../../lib/api'
import { Badge, Button, Card, Field, Modal, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ROLE, ST } from '../../data/codes'

export function Approvals() {
  useStore()
  const T = S.approvals
  const [act, setAct] = useState<{ a: Approval; ok: boolean } | null>(null)
  const [note, setNote] = useState('')
  const pending = approvalRows.filter(a => a.st === ST.Pending); const decided = approvalRows.filter(a => a.st !== ST.Pending)
  const start = (a: Approval, ok: boolean) => {
    if (ok && a.maker) { const g = runGuards('payrun', 'approve', { createdBy: a.maker }, { maker: a.maker, amount: 0 }); if (g.some(x => x.ok === false)) { toast(g.find(x => x.ok === false)!.msg, 'bad'); return } }
    if (ok && a.role === ROLE.CFO && a.type === ST.PaymentRun) { const g = runGuards('payrun', 'approve', {}, { amount: a.amt }).find(x => x.ok === false && x.title && x.msg.includes('CFO')); if (g) { toast(fill(T.needsCfo, { rule: a.rule, amt: money(a.amt), role: session.role }), 'bad'); return } }
    setNote(''); setAct({ a, ok })
  }
  const decide = () => {
    if (!act) return; const { a, ok } = act
    if (!ok && !note.trim()) { toast(T.reasonReq, 'bad'); return }
    a.st = ok ? ST.Approved : ST.Rejected; a.by = session.role; a.note = note; audit(a.st, a.doc, a.what)
    if (ok) {
      if (a.type === ST.InterestWaiver) { interestRows.filter(i => i.salesOrder === a.doc && i.status === ST.WaiverPending).forEach(i => { i.status = ST.Waived }); const b = bookingRows.find(x => x.salesOrder === a.doc); if (b) recalcBooking(b) }
      if (a.type === ST.DunningLevel4) { const d = dunningRows.find(x => x.salesOrder === a.doc && x.level === 'L4'); if (d) { d.approvalL4 = ST.Approved; d.status = ST.Approved; api.sendWhatsApp(d.dunning) } }
      if (a.type === ST.SupplementaryBudget) { const b = budsupRows.find(x => x.wbs === a.doc && x.status === ST.Requested); if (b) { b.status = ST.Approved; const w = wbsRows.find(x => x.wbs === b.wbs); if (w) w.budget += b.amount } }
      if (a.type === ST.PurchaseOrder) { const p = poRows.find(x => x.po === a.doc); if (p) { p.status = ST.Released; p.printedEMailed = ST.Yes } }
      if (a.pay) { a.pay.forEach(no => { const x = apinvRows.find(y => y.invoiceDoc === no); if (x) x.status = ST.Paid }); const pr = payrunRows.find(y => y.runId === a.doc); if (pr) { pr.status = ST.Paid; pr.checker = session.role; pr.utrsReceived = a.pay.length; pr.changedOn = today() } api.bankHostToHost(a.doc); toast(fill(T.bankSent, { n: a.pay.length })) }
    }
    commit(); setAct(null); toast(fill(T.done, { doc: a.doc, st: a.st.toLowerCase() }), ok ? 'ok' : 'warn')
  }
  return (
    <>
      <WorkbenchHeader wb="approvals" actions={<Badge value={fill(T.pending, { n: pending.length })} tone="warn" />} />
      <Card><Table rows={pending} columns={[
        { key: 'i', label: T.id, render: a => a.id }, { key: 'm', label: T.module, render: a => a.m }, { key: 't', label: T.type, render: a => a.type },
        { key: 'd', label: T.doc, render: a => <b>{a.doc}</b> }, { key: 'w', label: T.what, render: a => a.what }, { key: 'a', label: T.amount, numeric: true, render: a => (a.amt ? money(a.amt) : '—') },
        { key: 'r', label: T.role, render: a => a.role }, { key: 'g', label: T.age, render: a => fill(T.days, { n: a.age }) }, { key: 'u', label: T.rule, render: a => <span className="text-xs">{a.rule}</span> },
        { key: 'x', label: '', nowrap: true, render: a => <span className="flex gap-1"><Button size="sm" variant="primary" onClick={() => start(a, true)}>{T.approve}</Button><Button size="sm" onClick={() => start(a, false)}>{T.reject}</Button></span> }]} /></Card>
      {decided.length > 0 && <Card title={T.decided} className="mt-3"><Table rows={decided} columns={[
        { key: 'i', label: T.id, render: a => a.id }, { key: 'd', label: T.doc, render: a => a.doc }, { key: 'w', label: T.what, render: a => a.what }, { key: 's', label: '', render: a => <Badge value={a.st} /> }, { key: 'b', label: T.role, render: a => a.by ?? '' }, { key: 'n', label: '', render: a => <span className="text-xs">{a.note}</span> }]} /></Card>}
      <Modal open={!!act} onClose={() => setAct(null)} title={act ? fill(act.ok ? T.titleApprove : T.titleReject, { doc: act.a.doc }) : ''}
        actions={<><Button onClick={() => setAct(null)}>{T.cancel}</Button><Button variant={act?.ok ? 'primary' : 'danger'} onClick={decide}>{act?.ok ? T.approve : T.reject}</Button></>}>
        <p className="mb-2">{act?.a.what}</p>
        <Field label={act?.ok ? T.commentOpt : T.commentReq}><textarea rows={3} className="w-full" value={note} onChange={e => setNote(e.target.value)} /></Field>
      </Modal>
    </>
  )
}
