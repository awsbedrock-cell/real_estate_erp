import { useState } from 'react'
import { S } from '../../strings'
import { towerRows } from '../../data/tower'
import { bookingRows } from '../../data/booking'
import { custRows } from '../../data/cust'
import { milestoneRows } from '../../data/milestone'
import { checklistRows } from '../../data/checklist'
import { demandRows, type MilestoneInvoice } from '../../data/demand'
import { addDoc, commit, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { runGuards, type CheckResult } from '../../lib/rules'
import { ACTIVE_BOOKING, demandsOf, planOf, raiseDemand } from '../../lib/realestate'
import { api } from '../../lib/api'
import { fill, lakh, money } from '../../lib/format'
import { Badge, Button, Card, Field, Select, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

interface Line { so: string; seq: number; checks: CheckResult[] }
export function Demand() {
  useStore()
  const T = S.dem
  const towers = towerRows.filter(t => inProject(t.project))
  const [tw, setTw] = useState(towers.find(t => t.tower === 'CR-B')?.tower ?? towers[0]?.tower ?? '')
  const bks = bookingRows.filter(b => b.unit.startsWith(tw + '-') && ACTIVE_BOOKING.has(b.status) && b.status !== ST.CancellationRequested)
  const plan = planOf(bks[0]?.paymentPlan ?? (tw.startsWith('AV') ? 'TLP-AV' : 'CLP-CR'))
  const nextSeq = (so: string) => { const d = demandsOf(so); return (d.length ? Math.max(...d.map(x => x.seq)) : 0) + 1 }
  const seqs = [...new Set(bks.map(b => nextSeq(b.salesOrder)))].sort((a, b) => a - b)
  const [seq, setSeq] = useState(0)
  const cur = seq && seqs.includes(seq) ? seq : seqs[0] ?? 0
  const [lines, setLines] = useState<Line[]>([])
  const [made, setMade] = useState<MilestoneInvoice[]>([])
  const eligible = bks.filter(b => nextSeq(b.salesOrder) === cur && planOf(b.paymentPlan).some(l => l.seq === cur))
  const check = () => setLines(eligible.map(b => { const line = planOf(b.paymentPlan).find(l => l.seq === cur)!; return { so: b.salesOrder, seq: cur, checks: runGuards('demand', 'invoice', { salesOrder: b.salesOrder, seq: cur }, { seq: cur, taxable: Math.round(b.agreementValue * line.due / 100) }) } }))
  const run = () => {
    const ls = lines.length ? lines : eligible.map(b => { const line = planOf(b.paymentPlan).find(l => l.seq === cur)!; return { so: b.salesOrder, seq: cur, checks: runGuards('demand', 'invoice', { salesOrder: b.salesOrder, seq: cur }, { seq: cur, taxable: Math.round(b.agreementValue * line.due / 100) }) } })
    const out: MilestoneInvoice[] = []
    for (const l of ls.filter(x => x.checks.every(c => c.ok !== false))) {
      const b = bookingRows.find(x => x.salesOrder === l.so)!; const d = raiseDemand(b, l.seq); if (!d) continue
      const c = custRows.find(x => x.customer === b.customer); if (c?.gstinB2b) { const irn = api.generateIrn(d.invoice); d.irn = irn.irn; d.ackNo = irn.ackNo }
      addDoc(S.docType.invoice, d.invoice, b.salesOrder, `${d.milestone} · ${money(d.total)}`, 'SD'); out.push(d)
    }
    setMade(m => [...out, ...m]); setLines(ls); commit(); toast(fill(T.result, { ok: out.length, skip: ls.length - out.length }), out.length ? 'ok' : 'warn')
  }
  const send = (d: MilestoneInvoice) => { api.sendWhatsApp(d.invoice); addDoc(S.docType.demandLetter, 'DL-' + d.invoice.slice(3), d.salesOrder, d.milestone, 'SD'); commit(); toast(fill(T.sent, { inv: d.invoice })) }
  return (
    <>
      <WorkbenchHeader wb="demand" />
      <Card title={T.towers}><Table rows={towers} onRow={t => { setTw(t.tower); setSeq(0); setLines([]) }} selected={t => t.tower === tw} columns={[
        { key: 't', label: S.nav.project, render: t => <b>{t.tower}</b> }, { key: 'c', label: S.inv.type, render: t => t.configuration }, { key: 's', label: T.stage, render: t => <Badge value={t.constructionStage} tone="info" /> },
        { key: 'm', label: T.ms, render: t => { const ms = milestoneRows.filter(m => m.wbs.endsWith('.' + t.tower.split('-')[1])); return t.project === '1101' ? <span className="text-xs">{ms.filter(m => m.status === ST.Achieved).length}/{ms.length} {ST.Achieved.toLowerCase()} · {ms.filter(m => m.status === ST.Delayed).length} {ST.Delayed.toLowerCase()}</span> : '—' } },
        { key: 'q', label: T.qc, render: t => { const pend = checklistRows.filter(c => c.activity.startsWith(`ACT-${t.tower.split('-')[1]}-`) && c.status !== ST.Approved); return t.project === '1101' ? (pend.length ? <Badge value={`${pend.length} ${ST.Pending.toLowerCase()}`} /> : <Badge value={ST.Approved} />) : '—' } },
        { key: 'b', label: T.bookings, numeric: true, render: t => bookingRows.filter(b => b.unit.startsWith(t.tower + '-') && ACTIVE_BOOKING.has(b.status)).length }]} /></Card>
      <Card className="mt-3" title={fill(T.eligible, { m: plan.find(l => l.seq === cur)?.milestone ?? '—' })} right={<div className="flex items-end gap-2">
        <Field label={T.pickSeq}><Select value={String(cur)} onChange={e => { setSeq(Number(e.target.value)); setLines([]) }} options={seqs.map(s => ({ value: String(s), label: `${s} · ${plan.find(l => l.seq === s)?.milestone ?? ''}` }))} /></Field>
        <Button onClick={check}>{T.check}</Button><Button variant="primary" disabled={!eligible.length} onClick={run}>{fill(T.run, { n: eligible.length })}</Button></div>}>
        <Table rows={eligible} empty={T.none} rowTone={b => { const l = lines.find(x => x.so === b.salesOrder); return l ? (l.checks.some(c => c.ok === false) ? 'bad' : '') : '' }} columns={[
          { key: 's', label: T.so, render: b => <b>{b.salesOrder}</b> }, { key: 'c', label: T.cust, render: b => custRows.find(c => c.customer === b.customer)?.name ?? '' }, { key: 'u', label: T.unit, render: b => b.unit },
          { key: 'a', label: S.book.agreement, render: b => <Badge value={b.agreementStatus} /> },
          { key: 'v', label: T.value, numeric: true, render: b => { const l = planOf(b.paymentPlan).find(x => x.seq === cur); return l ? money(b.agreementValue * l.due / 100 * (1 + b.gstRate / 100)) : '' } },
          { key: 'r', label: T.rules, render: b => { const l = lines.find(x => x.so === b.salesOrder); if (!l) return <span className="text-xs text-subtle">—</span>; const bad = l.checks.filter(c => c.ok === false); return bad.length ? <span className="text-xs text-bad">{bad.map(c => `${c.id}: ${c.msg}`).join(' · ')}</span> : <Badge value={T.ready} tone="ok" /> } }]} />
      </Card>
      {made.length > 0 && <Card className="mt-3" title={T.recent}><Table rows={made} columns={[
        { key: 'i', label: S.docType.invoice, render: d => <b>{d.invoice}</b> }, { key: 's', label: T.so, render: d => d.salesOrder }, { key: 'm', label: S.book.milestone, render: d => d.milestone },
        { key: 't', label: S.book.amount, numeric: true, render: d => money(d.total) }, { key: 'n', label: T.irn, render: d => <span className="text-xs">{d.irn || '—'}</span> },
        { key: 'x', label: '', render: d => <Button size="sm" onClick={() => send(d)}>{T.letter}</Button> }]} /></Card>}
      <Card className="mt-3" title={S.col.list}><Table rows={demandRows.filter(d => d.status === ST.Overdue).slice(0, 8)} columns={[
        { key: 'i', label: S.docType.invoice, render: d => d.invoice }, { key: 's', label: T.so, render: d => d.salesOrder }, { key: 'm', label: S.book.milestone, render: d => d.milestone }, { key: 'b', label: S.col.overdue, numeric: true, render: d => lakh(d.balance) }, { key: 'st', label: '', render: d => <Badge value={d.status} /> }]} /></Card>
    </>
  )
}
