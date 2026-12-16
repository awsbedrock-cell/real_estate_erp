import { useState } from 'react'
import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import { rbac, roles } from '../../data/traceability'
import { bpmlActivities } from '../../data/bpml'
import { code5 } from '../../lib/governance'
import { fill } from '../../lib/format'
import { entityPath } from '../../config/navigation'
import { MODULE_ORDER } from '../../config/navigation'
import { Card, HBars, Select, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ROLE } from '../../data/codes'

export function Rbac() {
  const T = S.rbac; const [m, setM] = useState('SD')
  const keys = ENTITY_ORDER.filter(k => ENTITIES[k].meta.module === m && rbac[k]); const rl = [...new Set(keys.flatMap(k => Object.keys(rbac[k])))].sort()
  return (
    <>
      <WorkbenchHeader wb="rbac" rules={false} />
      <Split>
        <Card title={T.byActs}><HBars items={Object.entries(roles).sort((a, b) => b[1].acts - a[1].acts).slice(0, 14).map(([l, x]) => ({ label: `${l} · ${x.mods.join(', ')}`, value: x.acts }))} /></Card>
        <Card title={T.automation}><p className="mb-1 text-xs text-subtle">{T.automationHint}</p>{bpmlActivities.filter(a => a.who === ROLE.System).map(a => <div key={a.l5} className="text-xs">• <b>{code5(a)}</b> {a.l5.split(' - ')[1]}</div>)}</Card>
      </Split>
      <Card className="mt-3">
        <div className="mb-2 flex gap-2"><Select className="!w-auto" value={m} onChange={e => setM(e.target.value)} options={[...MODULE_ORDER]} /><span className="self-center text-xs text-subtle">{fill(T.grid, { e: keys.length, r: rl.length })}</span></div>
        <Table rows={keys} columns={[{ key: 'e', label: T.entity, render: k => <Link className="font-medium text-primary" to={entityPath(k)}>{ENTITIES[k].meta.title}</Link> }, ...rl.map(r => ({ key: r, label: <span className="text-xs">{r}</span>, render: (k: string) => <span className="text-xs">{rbac[k][r]?.slice().sort().join(' ') ?? ''}</span> }))]} />
      </Card>
    </>
  )
}
