import { useState } from 'react'
import { S } from '../../strings'
import { infraconRows } from '../../data/infracon'
import { boqRows } from '../../data/boq'
import { rabillRows, type RaBill } from '../../data/rabill'
import { addDoc, commit, session, toast, useStore } from '../../store/session'
import { formulas, nextNumber, runGuards, type CheckResult } from '../../lib/rules'
import { dd, fill, lakh, money, num, sum, today } from '../../lib/format'
import { Badge, Button, Card, Grid, Input, Progress, RuleBox, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

export function Infra() {
  useStore()
  const T = S.infra; const c = infraconRows[0]
  const [res, setRes] = useState<CheckResult[]>([])
  const [cert, setCert] = useState<Record<string, string>>({})
  const certify = (r: RaBill) => {
    const v = Number(cert[r.raBill] || r.submitted); const g = runGuards('rabill', 'certify', r, { certified: v }); setRes(g); if (g.some(x => x.ok === false)) { commit(); return }
    const f = formulas('rabill', { certified: v }); r.certified = v; r.retention = Math.round(f.retention); r.advanceRecovery = Math.round(f.advanceRecovery); r.gst = Math.round(f.gst); r.netReceivable = Math.round(f.net); r.status = ST.Invoiced
    addDoc(S.docType.raBill, r.raBill, c.contract, money(r.netReceivable), 'SD'); commit(); toast(fill(T.certifiedOk, { ra: r.raBill }))
  }
  const raise = () => {
    const done = sum(boqRows, b => b.executedQty * b.rate); const billed = sum(rabillRows, r => r.submitted); const amt = Math.max(0, Math.round(done - billed))
    const ra: RaBill = { raBill: nextNumber('rabill'), contract: c.contract, billNo: rabillRows.length + 1, periodTo: today(), submitted: amt, certified: 0, retention: 0, advanceRecovery: 0, gst: 0, netReceivable: 0, status: ST.Submitted, createdBy: session.role, createdOn: today(), changedOn: today() }
    rabillRows.push(ra); addDoc(S.docType.raBill, ra.raBill, c.contract, money(amt), 'SD'); commit(); toast(fill(T.newDone, { ra: ra.raBill, amt: lakh(amt) }))
  }
  return (
    <>
      <WorkbenchHeader wb="infra" actions={<Button variant="primary" onClick={raise}>{T.newBill}</Button>} />
      <Grid cols={4}>
        <StatCard label={T.contract} value={lakh(c.contractValue)} hint={`${c.client} · ${dd(c.finish)}`} /><StatCard label={T.certified} value={lakh(sum(rabillRows, r => r.certified))} />
        <StatCard label={T.retention} value={lakh(sum(rabillRows, r => r.retention))} /><StatCard label={T.advance} value={lakh(sum(rabillRows, r => r.advanceRecovery))} hint={`${lakh(c.mobilisationAdvance)} ${S.proj.advance.toLowerCase()}`} />
      </Grid>
      {res.length > 0 && <Card className="mt-3">{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</Card>}
      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Card title={T.boq}><Table rows={boqRows} columns={[
          { key: 'i', label: T.item, render: b => <><b>{b.boqItem}</b><br /><span className="text-xs">{b.description}</span></> }, { key: 'u', label: T.unit, render: b => b.unit }, { key: 'q', label: T.qty, numeric: true, render: b => num(b.contractQty) },
          { key: 'd', label: T.done, numeric: true, render: b => num(b.executedQty) }, { key: 'p', label: T.pct, render: b => <div className="w-20"><Progress value={b.executedQty} max={b.contractQty} tone="ok" /></div> }, { key: 'v', label: T.version, render: b => <span className="text-xs">{b.version}</span> }]} /></Card>
        <Card title={T.bills}><Table rows={rabillRows} columns={[
          { key: 'r', label: T.bill, render: r => <b>{r.raBill}</b> }, { key: 'p', label: S.dem.stage, render: r => dd(r.periodTo) }, { key: 's', label: T.submitted, numeric: true, render: r => lakh(r.submitted) },
          { key: 'c', label: T.certValue, numeric: true, render: r => (r.status === ST.Submitted ? <Input className="!min-h-[28px] !w-32 !py-0 text-right text-xs" type="number" value={cert[r.raBill] ?? String(r.submitted)} onChange={e => setCert(x => ({ ...x, [r.raBill]: e.target.value }))} /> : lakh(r.certified)) },
          { key: 't', label: T.retention, numeric: true, render: r => lakh(r.retention) }, { key: 'a', label: T.advance, numeric: true, render: r => lakh(r.advanceRecovery) }, { key: 'g', label: T.gst, numeric: true, render: r => lakh(r.gst) },
          { key: 'n', label: T.net, numeric: true, render: r => <b>{lakh(r.netReceivable)}</b> }, { key: 'st', label: T.status, render: r => <Badge value={r.status} /> },
          { key: 'x', label: '', render: r => (r.status === ST.Submitted ? <Button size="sm" variant="primary" onClick={() => certify(r)}>{T.certify}</Button> : null) }]} /></Card>
      </div>
    </>
  )
}
