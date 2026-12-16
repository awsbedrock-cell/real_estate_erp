import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ENTITIES } from '../data'
import { S } from '../strings'
import { govText as G } from '../strings/pages/gov'
import { fill } from '../lib/format'
import { moduleBook, moduleMarkdown } from '../lib/governance'
import { MODULE_ORDER } from '../config/navigation'
import { Button } from '../components/ui'
import { useSearchParams } from 'react-router-dom'
import { entityPath } from '../config/navigation'
import { Card, PageHeader, Tabs } from '../components/ui'
import { ActivityTable, RuleTable, ValidationTable, copyBA } from '../components/governance/ScreenRules'

type K = 'a' | 'b' | 'v'
function Section({ s }: { s: ReturnType<typeof moduleBook>[number] }) {
  const [tab, setTab] = useState<K>('a')
  return (
    <Card title={s.l2} right={<span className="text-xs text-subtle">{fill(G.book.counts, { a: s.acts.length, b: s.rules.length, v: s.validations.length })}</span>} className="mb-3">
      {s.entities.length > 0 && <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 text-xs"><span className="text-subtle">{G.book.screens}:</span>{s.entities.map(k => <Link key={k} to={entityPath(k)} className="font-medium text-primary">{ENTITIES[k].meta.title}</Link>)}</div>}
      <Tabs<K> value={tab} onChange={setTab} tabs={[{ key: 'a', label: `${G.panel.bpml} (${s.acts.length})` }, { key: 'b', label: `${G.panel.business} (${s.rules.length})` }, { key: 'v', label: `${G.panel.validation} (${s.validations.length})` }]} />
      {tab === 'a' ? <ActivityTable rows={s.acts} /> : tab === 'b' ? <RuleTable rows={s.rules} /> : <ValidationTable rows={s.validations} />}
    </Card>
  )
}
export function ModuleBook({ module, embedded }: { module: string; embedded?: boolean }) {
  const book = moduleBook(module)
  const name = S.modules[module]
  return (
    <>
      {!embedded && <PageHeader title={fill(G.book.title, { module: name })} subtitle={fill(G.book.counts, { a: book.reduce((n, s) => n + s.acts.length, 0), b: book.reduce((n, s) => n + s.rules.length, 0), v: book.reduce((n, s) => n + s.validations.length, 0) })} actions={<Button variant="primary" onClick={() => copyBA(moduleMarkdown(module, name))}>{G.ba.copy}</Button>} />}
      {embedded && <h2 className="mb-2">{fill(G.book.title, { module: name })} · <span className="text-subtle">{fill(G.book.counts, { a: book.reduce((n, s) => n + s.acts.length, 0), b: book.reduce((n, s) => n + s.rules.length, 0), v: book.reduce((n, s) => n + s.validations.length, 0) })}</span></h2>}
      {book.map(s => <Section key={s.l2} s={s} />)}
    </>
  )
}

/** /docs — everything for BA documentation in one place: module tabs, sections, three lists each. */
export function DocsPage() {
  const [params, setParams] = useSearchParams()
  const mods = [...MODULE_ORDER, 'ADM']
  const m = params.get('m') ?? mods[0]
  const totals = (mm: string) => { const b = moduleBook(mm); return { a: b.reduce((n, s) => n + s.acts.length, 0), b: b.reduce((n, s) => n + s.rules.length, 0), v: b.reduce((n, s) => n + s.validations.length, 0) } }
  return (
    <>
      <PageHeader title={G.ba.all} subtitle={G.ba.allSub} actions={<>
        <Button onClick={() => copyBA(moduleMarkdown(m, S.modules[m]))}>{fill(G.ba.copyModule, { module: S.modules[m] })}</Button>
        <Button variant="primary" onClick={() => copyBA(mods.map(x => moduleMarkdown(x, S.modules[x])).join('\n\n'))}>{G.ba.copyAll}</Button></>} />
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
        {mods.map(x => { const t = totals(x); return (
          <button key={x} type="button" onClick={() => setParams({ m: x })} className={`min-w-[150px] rounded-card border px-3 py-2 text-left ${x === m ? 'border-primary bg-primary text-white shadow-glow' : 'border-line bg-surface hover:border-primary-soft'}`}>
            <b className="block text-[13px]">{S.modules[x]}</b><span className={`text-xs ${x === m ? 'text-white/80' : 'text-subtle'}`}>{fill(G.ba.short, { a: t.a, b: t.b, v: t.v })}</span>
          </button>) })}
      </div>
      <ModuleBook module={m} embedded />
    </>
  )
}
