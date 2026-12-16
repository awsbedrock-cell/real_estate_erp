import { S } from '../../strings'
import { session, useStore } from '../../store/session'
import { fill } from '../../lib/format'
import { Card, Dot, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'

export function DocLog() {
  useStore()
  return (
    <>
      <WorkbenchHeader wb="docs" rules={false} />
      <Split>
        <Card title={fill(S.docs.docs, { n: session.log.length })}><Table rows={session.log} empty={S.docs.nothing} columns={[{ key: 't', label: '', render: l => <span className="text-xs">{l.ts}</span> }, { key: 'u', label: '', render: l => l.user }, { key: 'a', label: '', render: l => l.action }, { key: 'o', label: '', render: l => <b>{l.obj}</b> }, { key: 'd', label: '', render: l => <span className="text-xs text-subtle">{l.detail}</span> }]} /></Card>
        <Card title={fill(S.docs.fired, { n: session.fired.length })}><Table rows={session.fired} empty={S.docs.noRules} columns={[{ key: 't', label: '', render: f => <span className="text-xs">{f.ts}</span> }, { key: 'd', label: '', render: f => <Dot tone={f.ok === true ? 'ok' : f.ok === 'warn' ? 'warn' : 'bad'} /> }, { key: 'r', label: '', render: f => <><b>{f.id}</b> {f.title}<div className="text-xs text-subtle">{f.msg}</div></> }]} /></Card>
      </Split>
    </>
  )
}
