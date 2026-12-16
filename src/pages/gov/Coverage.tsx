import { useState } from 'react'
import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import { bpmlActivities } from '../../data/bpml'
import { l5ToScreen } from '../../data/traceability'
import { screenPath } from '../../config/navigation'
import { coverage } from '../../lib/rules'
import { code5 } from '../../lib/governance'
import { fill } from '../../lib/format'
import { Badge, Card, Grid, Input, PageHeader, Select, StatCard, Table } from '../../components/ui'

export function Coverage() {
  const T = S.coverage; const [q, setQ] = useState(''); const [m, setM] = useState('')
  const mapped = bpmlActivities.filter(a => l5ToScreen[code5(a)]).length
  const hero = bpmlActivities.filter(a => (l5ToScreen[code5(a)] ?? '').startsWith('h-')).length
  const biz = ENTITY_ORDER.reduce((n, k) => n + ENTITIES[k].rules.filter(r => r.id.startsWith('R-')).length, 0)
  const all = ENTITY_ORDER.reduce((n, k) => n + ENTITIES[k].rules.length, 0)
  const pending = ENTITY_ORDER.filter(k => coverage(k).pending)
  const rows = bpmlActivities.filter(a => (!m || a.m === m) && (!q || (a.l5 + a.what + a.who).toLowerCase().includes(q.toLowerCase())))
  const name = (t: string) => (t.startsWith('h-') ? S.wb[t.slice(2)]?.title : ENTITIES[t]?.meta.title) ?? t
  return (
    <>
      <PageHeader title={fill(T.title, { m: mapped, t: bpmlActivities.length })} subtitle={fill(T.sub, { h: hero })} />
      <Grid cols={4}>
        <StatCard label={T.mapped} value={`${mapped} / ${bpmlActivities.length}`} hint={T.unmapped} tone="up" />
        <StatCard label={T.entities} value={ENTITY_ORDER.length} hint={fill(T.fields, { n: ENTITY_ORDER.reduce((n, k) => n + ENTITIES[k].meta.fields.length, 0) })} />
        <StatCard label={T.rules} value={all} hint={fill(T.rulesHint, { b: biz, e: all - biz })} />
        <StatCard label={T.pending} value={pending.length} hint={pending.length ? pending.join(', ') : T.allOk} tone={pending.length ? 'dn' : 'up'} />
      </Grid>
      <Card className="mt-3">
        <div className="mb-2 flex flex-wrap gap-2"><Input className="!w-[260px]" placeholder={T.filter} value={q} onChange={e => setQ(e.target.value)} /><Select className="!w-auto" value={m} onChange={e => setM(e.target.value)} options={[{ value: '', label: T.allModules }, ...['FI', 'CO', 'MM', 'SD', 'PP', 'QM', 'PM', 'PS', 'CRM'].map(x => ({ value: x, label: x }))]} /><span className="self-center text-xs text-subtle">{fill(T.rows, { n: rows.length })}</span></div>
        <Table maxHeight="70vh" rows={rows} columns={[
          { key: 'a', label: S.gov.panel.activity, render: a => <><b>{code5(a)}</b> {a.l5.split(' - ')[1]}</> },
          { key: 'w', label: S.gov.panel.what, render: a => <span className="text-xs">{a.what}</span> }, { key: 'p', label: S.gov.panel.who, render: a => <span className="text-xs">{a.who}</span> },
          { key: 'f', label: S.gov.panel.fit, render: a => <Badge value={/Gap/.test(a.fit) ? a.fit : S.gov.panel.standard} tone={/Gap/.test(a.fit) ? 'warn' : 'ok'} /> },
          { key: 's', label: T.screen, render: a => { const t = l5ToScreen[code5(a)]; return <Link className="font-medium text-primary" to={screenPath(t)}>{name(t)}</Link> } },
          { key: 'k', label: T.kind, render: a => <span className="text-xs">{l5ToScreen[code5(a)].startsWith('h-') ? T.workbench : T.entity}</span> }]} />
      </Card>
    </>
  )
}
