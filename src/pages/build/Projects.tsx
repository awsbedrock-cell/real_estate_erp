import { useState } from 'react'
import { S } from '../../strings'
import { projRows } from '../../data/proj'
import { wbsRows, type WbsElement } from '../../data/wbs'
import { activityRows } from '../../data/activity'
import { budsupRows, type BudgetSupplement } from '../../data/budsup'
import { addDoc, commit, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { formulas, runGuards, type CheckResult } from '../../lib/rules'
import { dd, fill, lakh, money, num, sum } from '../../lib/format'
import { Badge, Button, Card, Field, Grid, Input, Progress, RuleBox, Select, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

export function Projects() {
  useStore()
  const T = S.proj
  const projs = projRows.filter(p => inProject(p.projectCode))
  const [pj, setPj] = useState(projs[0]?.project ?? '')
  const [w, setW] = useState('')
  const [amt, setAmt] = useState('25000000')
  const [res, setRes] = useState<CheckResult[]>([])
  const p = projRows.find(x => x.project === pj)
  const ws = wbsRows.filter(x => x.project === pj)
  const b = sum(ws, x => x.budget), c = sum(ws, x => x.committed), a = sum(ws, x => x.actual), adv = sum(ws, x => x.advancePaid)
  const cps = p ? formulas('proj', { cost: b, area: p.saleableAreaSqFt || 1 }) : null
  const test = () => { const wb = wbsRows.find(x => x.wbs === (w || ws[0]?.wbs)); if (!wb) return; setRes(runGuards('wbs', 'commit', wb, { amount: Number(amt) })); commit() }
  const approve = (s: BudgetSupplement) => { const r = runGuards('budsup', 'approve', s); setRes(r); if (r.some(x => x.ok === false)) { commit(); return } s.status = ST.Approved; const wb = wbsRows.find(x => x.wbs === s.wbs); if (wb) wb.budget += s.amount; addDoc(S.docType.budget, s.request, s.wbs, money(s.amount), 'PS'); commit(); toast(fill(T.approved, { id: s.request, wbs: s.wbs, amt: lakh(s.amount) })) }
  const used = (x: WbsElement) => (x.committed / (x.budget || 1)) * 100
  return (
    <>
      <WorkbenchHeader wb="projects" actions={<Select className="!w-auto max-w-full" value={pj} onChange={e => setPj(e.target.value)} options={projs.map(x => ({ value: x.project, label: `${x.project} · ${x.description}` }))} />} />
      <Grid cols={4}>
        <StatCard label={T.budget} value={lakh(b)} /><StatCard label={T.committed} value={lakh(c)} hint={`${num(Math.round(c / (b || 1) * 100))}% ${T.used.toLowerCase()}`} />
        <StatCard label={T.actual} value={lakh(a)} hint={`${T.advance}: ${lakh(adv)}`} />
        <StatCard label={T.costSqft} value={p && p.saleableAreaSqFt ? money(cps?.costPerSqft ?? 0) : '—'} hint={p ? `${T.saleable} ${num(p.saleableAreaSqFt)} · ${T.builtUp} ${num(p.builtUpAreaSqFt)}` : ''} />
      </Grid>
      <Card className="mt-3"><Table rows={ws} rowTone={x => (used(x) > 100 ? 'bad' : used(x) >= 90 ? 'warn' : '')} onRow={x => setW(x.wbs)} selected={x => x.wbs === w} columns={[
        { key: 'w', label: T.wbs, render: x => <b>{x.wbs}</b> }, { key: 'd', label: T.desc, render: x => x.description }, { key: 'b', label: T.budget, numeric: true, render: x => lakh(x.budget) },
        { key: 'c', label: T.committed, numeric: true, render: x => lakh(x.committed) }, { key: 'a', label: T.actual, numeric: true, render: x => lakh(x.actual) }, { key: 'v', label: T.advance, numeric: true, render: x => lakh(x.advancePaid) },
        { key: 'f', label: T.available, numeric: true, render: x => lakh(x.budget - x.committed) }, { key: 'u', label: T.used, render: x => <div className="w-28"><Progress value={used(x)} tone={used(x) > 100 ? 'bad' : used(x) >= 90 ? 'warn' : 'ok'} /></div> }]} /></Card>
      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Card title={T.check}>
          <div className="flex flex-wrap items-end gap-2"><Field label={T.wbs}><Select value={w || ws[0]?.wbs} onChange={e => setW(e.target.value)} options={ws.map(x => x.wbs)} /></Field>
            <Field label={T.commit}><Input type="number" value={amt} onChange={e => setAmt(e.target.value)} /></Field><Button variant="primary" onClick={test}>{T.check}</Button></div>
          {res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
          <h3 className="mt-3">{T.supp}</h3>
          <Table rows={budsupRows} columns={[{ key: 'r', label: T.request, render: s => s.request }, { key: 'w', label: T.wbs, render: s => s.wbs }, { key: 'e', label: T.reason, render: s => s.reason }, { key: 'a', label: T.amount, numeric: true, render: s => lakh(s.amount) }, { key: 's', label: '', render: s => <Badge value={s.status} /> }, { key: 'x', label: '', render: s => s.status === ST.Requested ? <Button size="sm" onClick={() => approve(s)}>{T.approve}</Button> : null }]} />
        </Card>
        <Card title={T.schedule}><Table rows={activityRows.filter(x => ws.some(y => y.wbs === x.wbs))} maxHeight="420px" rowTone={x => (x.status === ST.Delayed ? 'bad' : '')} columns={[
          { key: 'a', label: T.activity, render: x => <><b>{x.activity}</b><br /><span className="text-xs">{x.description}</span></> }, { key: 'p', label: T.planned, render: x => dd(x.plannedFinish) }, { key: 'f', label: T.actualF, render: x => dd(x.actualFinish) },
          { key: 'g', label: T.progress, render: x => <div className="w-24"><Progress value={x.progress} tone={x.status === ST.Delayed ? 'bad' : 'ok'} /></div> }, { key: 's', label: T.status, render: x => <Badge value={x.status} /> }]} empty="—" /></Card>
      </div>
    </>
  )
}
