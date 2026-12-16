import { useState } from 'react'
import { Link } from 'react-router-dom'
import { govText as G } from '../../strings/pages/gov'
import { screenGovernance, code5, governanceMarkdown, type RuleLine, type ValidationLine } from '../../lib/governance'
import { copyText } from '../../lib/dom'
import { toast } from '../../store/session'
import type { BpmlActivity } from '../../data/bpml'
import { Badge, Table } from '../ui'

type K = 'a' | 'b' | 'v'
export function ActivityTable({ rows }: { rows: BpmlActivity[] }) {
  return <Table rows={rows} empty={G.panel.none} columns={[
    { key: 'c', label: G.panel.activity, render: a => <><b>{code5(a)}</b> {a.l5.split(' - ')[1]}</> },
    { key: 'w', label: G.panel.what, render: a => <span className="text-xs">{a.what}</span> },
    { key: 'p', label: G.panel.who, render: a => <span className="text-xs">{a.who}</span> },
    { key: 'f', label: G.panel.fit, render: a => <Badge value={/Gap/.test(a.fit) ? a.fit : G.panel.standard} tone={/Gap/.test(a.fit) ? 'warn' : 'ok'} /> }]} />
}
export function RuleTable({ rows }: { rows: RuleLine[] }) {
  return <Table rows={rows} empty={G.panel.none} columns={[
    { key: 'i', label: G.panel.rule, nowrap: true, render: r => <b>{r.id}</b> },
    { key: 't', label: G.panel.cls, render: r => <span className="text-xs text-subtle">{r.cls}</span> },
    { key: 'l', label: G.panel.logic, render: r => <><div className="font-medium">{r.title}</div><div className="text-xs text-subtle">{r.logic}</div></> },
    { key: 'e', label: G.panel.entity, render: r => <span className="text-xs">{r.entity}</span> },
    { key: 'o', label: G.panel.origin, nowrap: true, render: r => <span className="text-xs">{r.origin}</span> }]} />
}
export function ValidationTable({ rows }: { rows: ValidationLine[] }) {
  return <Table rows={rows} empty={G.panel.none} columns={[
    { key: 'e', label: G.panel.entity, render: v => <span className="text-xs">{v.entity}</span> },
    { key: 'f', label: G.panel.field, render: v => <b className="text-[13px]">{v.field}</b> },
    { key: 'c', label: G.panel.check, render: v => <span className="text-xs">{v.check}</span> }]} />
}
/** Compact bar at the top of a screen: BPML activities · business rules · validation rules. */
export function copyBA(text: string) { copyText(text).then(() => toast(G.ba.copied), () => toast(G.ba.blocked, 'bad')) }
export function ScreenRules(props: { entity?: string; workbench?: string; title?: string; extra?: React.ReactNode }) {
  const [open, setOpen] = useState<K | null>(null)
  const g = screenGovernance(props)
  const chip = (k: K, label: string, n: number) => (
    <button type="button" onClick={() => setOpen(open === k ? null : k)} className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-[12.5px] font-medium ${open === k ? 'bg-primary text-white' : 'bg-muted text-primary hover:bg-primary-soft/30'}`}>{label}<span className={`rounded-pill px-1.5 text-xs ${open === k ? 'bg-white/25' : 'bg-surface'}`}>{n}</span></button>
  )
  return (
    <div className="mb-3 rounded-card border border-line bg-surface px-3 py-2 shadow-card">
      <div className="flex flex-wrap items-center gap-2">{chip('a', G.panel.bpml, g.acts.length)}{chip('b', G.panel.business, g.rules.length)}{chip('v', G.panel.validation, g.validations.length)}<span className="flex-1" />{props.extra}<button type="button" className="text-xs font-medium text-primary" onClick={() => copyBA(governanceMarkdown(props.title ?? '', g))}>{G.ba.copy}</button>
        {open && <button type="button" className="text-xs text-subtle" onClick={() => setOpen(null)}>{G.panel.hide}</button>}</div>
      {open && <div className="mt-2 max-h-[46vh] overflow-auto">{open === 'a' ? <ActivityTable rows={g.acts} /> : open === 'b' ? <RuleTable rows={g.rules} /> : <ValidationTable rows={g.validations} />}</div>}
    </div>
  )
}
export function BookLink({ module }: { module: string }) {
  return <Link to={`/m/${module}`} className="text-xs font-medium text-primary">{G.book.open}</Link>
}
