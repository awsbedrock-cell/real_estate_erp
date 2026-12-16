import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ENTITIES } from '../data'
import type { Row } from '../data/types'
import { S } from '../strings'
import { fill, money, sum } from '../lib/format'
import { can } from '../lib/access'
import { RULE_CLASSES, coverage, isFlagged } from '../lib/rules'
import { copyText } from '../lib/dom'
import { plantRows } from '../store/db'
import { toast, useStore } from '../store/session'
import { workbenchOfEntity } from '../data/traceability'
import { wbPath } from '../config/navigation'
import { Badge, Button, Card, Input, LinkButton, Modal, PageHeader, Pill, Table, btnClass } from '../components/ui'
import { Cell, isNumeric } from '../components/entity/cells'
import { EntityDrawer } from '../components/entity/EntityDrawer'
import { EntityForm } from '../components/entity/EntityForm'
import { ScreenRules } from '../components/governance/ScreenRules'

const PAGE = 50
export function EntityPage({ entityKey }: { entityKey: string }) {
  useStore()
  const [params] = useSearchParams()
  const d = ENTITIES[entityKey]
  const [q, setQ] = useState(params.get('q') ?? '')
  const [st, setSt] = useState('')
  const [sort, setSort] = useState<{ k: string; dir: 1 | -1 } | null>(null)
  const [page, setPage] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const [form, setForm] = useState<{ index: number | null; copy?: boolean } | null>(null)
  const [audit, setAudit] = useState(false)
  const F = d.meta.fields.filter(f => !f.audit); const cols = F.slice(0, 10); const stf = F.find(f => f.kind === 'st')
  const all = plantRows(entityKey)
  const filtered = useMemo(() => {
    let rows = all.map(r => ({ r, i: d.rows.indexOf(r) }))
    if (q) { const ql = q.toLowerCase(); rows = rows.filter(({ r }) => Object.values(r).some(v => String(v ?? '').toLowerCase().includes(ql))) }
    return rows
  }, [all, q, d.rows])
  const counts: Record<string, number> = {}; if (stf) filtered.forEach(({ r }) => { const k = String(r[stf.name]); counts[k] = (counts[k] ?? 0) + 1 })
  let rows = stf && st ? filtered.filter(({ r }) => r[stf.name] === st) : filtered
  if (sort) { const f = F.find(x => x.name === sort.k)!; rows = [...rows].sort((a, b) => (isNumeric(f) ? (Number(a.r[sort.k]) || 0) - (Number(b.r[sort.k]) || 0) : String(a.r[sort.k] ?? '').localeCompare(String(b.r[sort.k] ?? ''))) * sort.dir) }
  const pages = Math.max(1, Math.ceil(rows.length / PAGE)); const pg = Math.min(page, pages - 1); const view = rows.slice(pg * PAGE, pg * PAGE + PAGE)
  const sums = cols.filter(f => f.kind === 'money').slice(0, 2)
  const cov = coverage(entityKey); const wb = workbenchOfEntity[entityKey]
  const csv = () => { const t = [d.meta.fields.map(f => f.label).join(','), ...rows.map(({ r }) => d.meta.fields.map(f => `"${String(r[f.name] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n'); copyText(t).then(() => toast(fill(S.entity.copied, { n: rows.length })), () => toast(S.entity.clipboardBlocked, 'bad')) }
  return (
    <>
      <PageHeader title={d.meta.title} subtitle={fill(S.entity.records, { n: rows.length })} actions={<>
        {wb && <LinkButton to={wbPath(wb)}>{S.entity.openWorkbench}</LinkButton>}
        <details className="relative"><summary className={`${btnClass()} list-none [&::-webkit-details-marker]:hidden`}>{S.entity.more}</summary>
          <div className="absolute right-0 top-10 z-30 flex min-w-[210px] flex-col rounded-xl border border-line bg-surface p-1.5 shadow-pop">
            <button type="button" className="rounded-lg px-2.5 py-2 text-left text-[13px] hover:bg-muted" onClick={() => setAudit(true)}>{fill(S.entity.ruleAudit, { n: cov.n })}</button>
            <button type="button" className="rounded-lg px-2.5 py-2 text-left text-[13px] hover:bg-muted" onClick={csv}>{S.entity.copyCsv}</button>
            <LinkButton variant="ghost" to={`${wbPath('upload')}?entity=${entityKey}`}>{S.entity.upload}</LinkButton>
          </div></details>
        <Button variant="primary" disabled={!can(entityKey, 'C')} title={can(entityKey, 'C') ? '' : S.entity.noCreate} onClick={() => setForm({ index: null })}>{S.entity.add}</Button>
      </>} />
      <ScreenRules entity={entityKey} title={d.meta.title} />
      <Card>
        <div className="mb-2.5 flex flex-wrap items-center gap-2">
          <Input className="!w-[240px]" placeholder={S.entity.filter} value={q} onChange={e => { setQ(e.target.value); setPage(0) }} />
          {stf && <><Button size="sm" variant={!st ? 'primary' : 'default'} onClick={() => setSt('')}>{S.entity.all} {filtered.length}</Button>
            {Object.keys(counts).map(k => <Button key={k} size="sm" variant={st === k ? 'primary' : 'default'} onClick={() => { setSt(k); setPage(0) }}>{k} {counts[k]}</Button>)}</>}
          <span className="flex-1" />
          {sums.map(f => <Pill key={f.name}>{fill(S.entity.sigma, { label: f.label })}<b>{money(sum(rows, x => Number(x.r[f.name])))}</b></Pill>)}
        </div>
        <Table<{ r: Row; i: number }> maxHeight="68vh" rows={view} onRow={x => setOpen(x.i)} rowTone={x => (isFlagged(entityKey, x.r) ? 'warn' : '')} empty={S.entity.noRecords}
          columns={cols.map(f => ({ key: f.name, label: f.label, numeric: isNumeric(f), sorted: sort?.k === f.name ? (sort.dir > 0 ? 'asc' : 'desc') : undefined,
            onSort: () => setSort(s => ({ k: f.name, dir: s?.k === f.name ? (s.dir === 1 ? -1 : 1) : 1 })), render: x => <Cell f={f} v={x.r[f.name]} /> }))} />
        <div className="mt-2 flex flex-wrap items-center gap-2"><span className="flex-1 text-xs text-subtle">{fill(S.entity.rows, { from: rows.length ? pg * PAGE + 1 : 0, to: Math.min(rows.length, pg * PAGE + PAGE), total: rows.length })}</span>
          <Button size="sm" disabled={!pg} onClick={() => setPage(pg - 1)}>{S.entity.prev}</Button><Button size="sm" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>{S.entity.next}</Button></div>
      </Card>
      {open != null && <EntityDrawer entityKey={entityKey} index={open} onClose={() => setOpen(null)} onEdit={() => setForm({ index: open })} onCopy={() => setForm({ index: open, copy: true })} />}
      {form && <EntityForm entityKey={entityKey} index={form.index} copy={form.copy} onClose={() => setForm(null)} onSaved={i => { setForm(null); setOpen(i) }} />}
      <Modal open={audit} wide onClose={() => setAudit(false)} title={fill(S.entity.auditTitle, { title: d.meta.title })} actions={<Button onClick={() => setAudit(false)}>{S.entity.close}</Button>}>
        <p className="mb-2 text-xs text-subtle">{fill(S.entity.auditSummary, { n: cov.n, pct: cov.pct })} {d.meta.transactional ? <>{S.entity.auditTrans} <b className={cov.pending ? 'text-bad' : 'text-ok'}>{cov.pending ? S.entity.pending : S.entity.complete}</b></> : S.entity.auditMaster} {fill(S.entity.origins, { list: d.meta.origins.join(', ') || '—' })}</p>
        <Table columns={[{ key: 'c', label: '', render: (c: string) => <b>{c}</b> }, { key: 's', label: '', render: c => <Badge value={cov.byClass[c].length ? S.entity.emitted : S.entity.notApplicable} tone={cov.byClass[c].length ? 'ok' : 'mute'} /> },
          { key: 'r', label: '', render: c => cov.byClass[c].length ? cov.byClass[c].map(x => <div key={x.id} className="text-xs"><b>{x.id}</b> {x.title} <span className="text-subtle">{x.origin}</span></div>) : <span className="text-xs text-subtle">{S.entity.noRule}</span> }]} rows={[...RULE_CLASSES]} />
      </Modal>
    </>
  )
}
