import { useState } from 'react'
import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { bpmlScenarios } from '../../data/bpml'
import { l5ToScreen } from '../../data/traceability'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import { screenPath } from '../../config/navigation'
import { addDoc, commit, recordRule, session, toast, useStore } from '../../store/session'
import { fill, ri } from '../../lib/format'
import { Button, Card, Dot, Progress, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'

const allRules = () => ENTITY_ORDER.flatMap(k => ENTITIES[k].rules.filter(r => r.id.startsWith('R-')))
export function Walker() {
  useStore()
  const T = S.walker; const names = [...new Set(bpmlScenarios.map(x => x.s))]
  const [sel, setSel] = useState(names[0]); const steps = bpmlScenarios.filter(x => x.s === sel); const done = session.walk[sel] ?? 0
  const rulesOf = (code: string) => [...new Map(allRules().filter(r => r.origin === code).map(r => [r.id, r])).values()]
  const step = () => {
    const x = steps[session.walk[sel] ?? 0]; if (!x) return; const code = x.act.split(' - ')[0]
    const doc = String(x.out || 'DOC').replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() + '-' + (70340 + ri(1, 9999))
    session.walkDocs[`${sel}#${x.n}`] = doc; addDoc(x.out, doc, sel.split(' — ')[0], x.what, x.m)
    rulesOf(code).forEach(r => recordRule(r.id, true, sel.split(' — ')[0], r.title)); session.walk[sel] = (session.walk[sel] ?? 0) + 1
    return { x, doc }
  }
  return (
    <>
      <WorkbenchHeader wb="walker" />
      <div className="grid gap-3 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)]">
        <Card className="!p-1.5">{names.map(n => { const c = bpmlScenarios.filter(y => y.s === n).length; return (
          <button key={n} type="button" onClick={() => setSel(n)} className={`block w-full rounded-ctl p-2 text-left ${n === sel ? 'bg-muted' : 'hover:bg-muted/60'}`}>
            <div className="text-xs"><b>{n.split(' — ')[0]}</b> {n.split(' — ')[1]}</div><div className="mt-1"><Progress value={session.walk[n] ?? 0} max={c} tone="ok" /></div></button>) })}</Card>
        <Card title={sel}>
          <p className="text-subtle">{steps[0].story}</p>
          <div className="my-2 flex flex-wrap items-center gap-2">
            <Button variant="primary" disabled={done >= steps.length} onClick={() => { const r = step(); commit(); if (r) toast(fill(T.stepToast, { n: session.walk[sel], out: r.x.out, doc: r.doc })) }}>{done >= steps.length ? T.complete : fill(T.run, { n: done + 1 })}</Button>
            <Button disabled={done >= steps.length} onClick={() => { while ((session.walk[sel] ?? 0) < steps.length) step(); commit(); toast(fill(T.allDone, { n: steps.length })) }}>{T.runAll}</Button>
            <Button onClick={() => { session.walk[sel] = 0; commit() }}>{T.reset}</Button><span className="text-xs text-subtle">{fill(T.done, { d: done, t: steps.length })}</span>
          </div>
          <Table rows={steps} rowTone={x => (x.n - 1 === done ? 'warn' : '')} columns={[
            { key: 'n', label: T.step, render: x => (x.n <= done ? <Dot tone="ok" /> : x.n) }, { key: 'w', label: T.what, render: x => x.what }, { key: 'm', label: T.module, render: x => x.m },
            { key: 'a', label: T.activity, render: x => <Link className="text-xs font-medium text-primary" to={screenPath(l5ToScreen[x.act.split(' - ')[0]] ?? '')}>{x.act}</Link> }, { key: 'p', label: T.who, render: x => <span className="text-xs">{x.who}</span> },
            { key: 'o', label: T.output, render: x => <span className="text-xs">{x.out}{x.n <= done && session.walkDocs[`${sel}#${x.n}`] ? <><br /><b>{session.walkDocs[`${sel}#${x.n}`]}</b></> : null}</span> },
            { key: 'r', label: T.rules, render: x => <span className="text-xs">{rulesOf(x.act.split(' - ')[0]).map(r => r.id).join(' ')}</span> }]} />
        </Card>
      </div>
    </>
  )
}
