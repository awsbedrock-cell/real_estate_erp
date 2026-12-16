import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import { S } from '../../strings'
import { daysBetween, fill, today } from '../../lib/format'
import { can } from '../../lib/access'
import { RULE_CLASSES, coverage, deleteBlockers, validateSave } from '../../lib/rules'
import { audit, commit, session, toast } from '../../store/session'
import { labelOf } from '../../store/db'
import { workbenchOfEntity } from '../../data/traceability'
import { entityPath, wbPath } from '../../config/navigation'
import { Badge, Button, Drawer, Field, FormGrid, LinkButton, Notice, ReadOnly, Select, Table, Tabs } from '../ui'
import { Cell } from './cells'
import { logOnRefs, postAccounting } from './effects'

type TabKey = 'd' | 'f' | 'r' | 'l'
export function EntityDrawer({ entityKey, index, onClose, onEdit, onCopy }: { entityKey: string; index: number; onClose: () => void; onEdit: () => void; onCopy: () => void }) {
  const [tab, setTab] = useState<TabKey>('d')
  const d = ENTITIES[entityKey]; const r = d.rows[index]
  if (!r) return null
  const id = String(r[d.meta.idField]); const st = d.meta.fields.find(f => f.kind === 'st')
  const flow = d.rules.find(x => x.kind === 'flow'); const cur = st ? String(r[st.name]) : ''
  const setStatus = (v: string) => {
    if (!v || !st) return
    if (/Approved|Released|Posted/.test(v) && d.rules.some(x => x.check === 'makerChecker') && r.createdBy === session.role) { toast(S.entity.makerChecker, 'bad'); return }
    r[st.name] = v; r.changedOn = today(); audit(`${cur} → ${v}`, id); logOnRefs(entityKey, r, id, v)
    const doc = postAccounting(entityKey, id, v); commit(); toast(fill(S.entity.statusChanged, { id, from: cur, to: v }))
    if (doc) toast(fill(S.entity.accountingDoc, { doc, id }))
  }
  const remove = () => {
    const blk = deleteBlockers(entityKey, id); if (blk.length) { toast(fill(S.rules.referencedBad, { list: blk.slice(0, 3).join('; ') }), 'bad'); return }
    if (/Posted|Paid|Closed|Settled|Delivered/.test(cur)) { toast(S.rules.postedBad, 'bad'); return }
    d.rows.splice(index, 1); audit(S.entity.del, id); commit(); toast(fill(S.entity.deleted, { id })); onClose()
  }
  const links: React.ReactNode[] = []
  for (const f of d.meta.fields.filter(f => f.ref && r[f.name])) links.push(<div key={'o' + f.name}>→ <Link className="font-medium text-primary" to={`${entityPath(f.ref!)}?q=${encodeURIComponent(String(r[f.name]))}`}>{labelOf(f.ref!, String(r[f.name]))}</Link> <span className="text-xs text-subtle">{f.label} · {ENTITIES[f.ref!].meta.title}</span></div>)
  for (const k of ENTITY_ORDER) for (const f of ENTITIES[k].meta.fields.filter(f => f.ref === entityKey)) {
    const hits = ENTITIES[k].rows.filter(x => String(x[f.name]) === id)
    if (hits.length) links.push(<div key={k + f.name}>← {hits.length} × <Link className="font-medium text-primary" to={`${entityPath(k)}?q=${encodeURIComponent(id)}`}>{ENTITIES[k].meta.title}</Link> <span className="text-xs text-subtle">{fill(S.entity.via, { field: f.label })}</span></div>)
  }
  const cov = coverage(entityKey); const errs = validateSave(entityKey, r, false, index)
  const wb = workbenchOfEntity[entityKey]
  return (
    <Drawer open onClose={onClose} header={<>
      <div className="flex items-start gap-2"><div className="min-w-0 flex-1"><div className="text-xs text-subtle">{d.meta.title}</div><h2 className="flex flex-wrap items-center gap-2">{id}{st && <Badge value={cur} />}</h2>
        {st && r.changedOn ? <div className="text-xs text-subtle">{fill(S.entity.daysInStatus, { n: Math.max(0, daysBetween(String(r.changedOn), today())) })}</div> : null}</div><Button onClick={onClose}>{S.entity.close}</Button></div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Button size="sm" onClick={onEdit} disabled={!can(entityKey, 'U')} title={can(entityKey, 'U') ? '' : S.entity.noChange}>{S.entity.edit}</Button>
        {st && flow?.states && <Select className="!min-h-[28px] !w-auto text-[13px]" disabled={!can(entityKey, 'U')} value="" onChange={e => setStatus(e.target.value)} options={[{ value: '', label: S.entity.setStatus }, ...flow.states.filter(x => x !== cur).map(x => ({ value: x, label: x }))]} />}
        <Button size="sm" onClick={remove} disabled={!can(entityKey, 'C')}>{S.entity.del}</Button>
        <Button size="sm" onClick={onCopy}>{S.entity.copyAsNew}</Button>
        {wb && <LinkButton size="sm" to={wbPath(wb)}>{S.entity.workbench}</LinkButton>}
      </div></>}>
      <Tabs<TabKey> value={tab} onChange={setTab} tabs={[{ key: 'd', label: S.entity.tabDetails }, { key: 'f', label: S.entity.tabFlow }, { key: 'r', label: S.entity.tabRules }, { key: 'l', label: S.entity.tabLog }]} />
      {tab === 'd' && <FormGrid>{d.meta.fields.map(f => <Field key={f.name} label={f.label}><ReadOnly>{f.ref ? labelOf(f.ref, String(r[f.name] ?? '')) : <Cell f={f} v={r[f.name]} />}</ReadOnly></Field>)}</FormGrid>}
      {tab === 'f' && <div className="space-y-1">{links.length ? links : <span className="text-subtle">{S.entity.noLinks}</span>}</div>}
      {tab === 'r' && <>
        <p className="mb-2 text-xs text-subtle">{S.entity.liveCheck} {Object.keys(errs).length ? <b className="text-bad">{fill(S.entity.issues, { n: Object.keys(errs).length })}</b> : <b className="text-ok">{S.entity.allPass}</b>}</p>
        {Object.entries(errs).map(([k, v]) => <Notice key={k} tone="bad">{k}: {v}</Notice>)}
        <Table columns={[{ key: 'c', label: '', render: (c: string) => <b>{c}</b> }, { key: 'r', label: '', render: (c: string) => cov.byClass[c].length ? cov.byClass[c].map(x => <div key={x.id} className="text-xs"><b>{x.id}</b> {x.title}</div>) : <span className="text-xs text-subtle">{S.entity.noRule}</span> }]} rows={[...RULE_CLASSES]} />
      </>}
      {tab === 'l' && <Table columns={[{ key: 't', label: S.entity.when, render: (x: { ts: string; user: string; what: string }) => x.ts }, { key: 'u', label: S.entity.who, render: x => x.user }, { key: 'w', label: S.entity.what, render: x => x.what }]}
        rows={[...session.log.filter(l => l.obj === id).map(l => ({ ts: l.ts, user: l.user, what: `${l.action} ${l.detail}` })), { ts: String(r.changedOn ?? ''), user: String(r.createdBy ?? ''), what: S.entity.changed }, { ts: String(r.createdOn ?? ''), user: String(r.createdBy ?? ''), what: S.entity.created }]} />}
    </Drawer>
  )
}
