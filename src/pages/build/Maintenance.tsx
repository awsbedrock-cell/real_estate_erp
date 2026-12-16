import { S } from '../../strings'
import { eqRows } from '../../data/eq'
import { notifRows, type Notification } from '../../data/notif'
import { moRows, type MaintenanceOrder } from '../../data/mo'
import { addDoc, commit, session, toast, useStore } from '../../store/session'
import { nextNumber } from '../../lib/rules'
import { dd, fill, lakh, money, num, sum, today } from '../../lib/format'
import { Badge, Button, Card, Grid, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

const eqName = (e: string) => eqRows.find(x => x.equipment === e)?.description ?? e
export function Maintenance() {
  useStore()
  const T = S.maint
  const open = notifRows.filter(n => n.status !== ST.Completed)
  const avail = eqRows.filter(e => e.status === ST.Running || e.status === ST.Idle).length / Math.max(1, eqRows.length) * 100
  const mttr = sum(notifRows, n => n.downtimeHours) / Math.max(1, notifRows.length)
  const order = (n: Notification) => { const mo: MaintenanceOrder = { order: nextNumber('mo'), notification: n.notification, equipment: n.equipment, type: ST.PM01Breakdown, plannedCost: 85000, actualCost: 0, settleTo: ST.WBS, status: ST.Released, createdBy: session.role, createdOn: today(), changedOn: today() }; moRows.unshift(mo); n.status = ST.InProcess; const e = eqRows.find(x => x.equipment === n.equipment); if (e) e.status = ST.UnderMaintenance; addDoc(S.docType.notification, mo.order, n.notification, eqName(n.equipment), 'PM'); commit(); toast(fill(T.ordered, { mo: mo.order, eq: eqName(n.equipment) })) }
  const close = (m: MaintenanceOrder) => { m.status = ST.Settled; m.actualCost = m.actualCost || Math.round(m.plannedCost * 1.08); const n = notifRows.find(x => x.notification === m.notification); if (n) n.status = ST.Completed; const e = eqRows.find(x => x.equipment === m.equipment); if (e) e.status = ST.Running; commit(); toast(fill(T.closed, { mo: m.order, to: m.settleTo })) }
  const report = () => { const e = eqRows.find(x => x.status === ST.Running); if (!e) return; const no = nextNumber('notif'); notifRows.unshift({ notification: no, equipment: e.equipment, type: ST.M1Breakdown, priority: ST.N1VeryHigh, damageCode: ST.HydraulicLeak, reportedOn: today(), downtimeHours: 0, status: ST.Open, createdBy: session.role, createdOn: today(), changedOn: today() }); e.status = ST.Breakdown; commit(); toast(fill(T.reported, { no, eq: e.description }), 'warn') }
  return (
    <>
      <WorkbenchHeader wb="maint" actions={<Button onClick={report}>{T.report}</Button>} />
      <Grid cols={4}><StatCard label={T.avail} value={`${num(Math.round(avail))}%`} /><StatCard label={T.notifs} value={open.length} tone={open.length ? 'dn' : ''} /><StatCard label={T.mttr} value={`${num(Math.round(mttr * 10) / 10)} h`} /><StatCard label={T.actual} value={lakh(sum(moRows, m => m.actualCost))} /></Grid>
      <div className="mt-3 grid gap-3 xl:grid-cols-2">
        <Card title={T.notifs}><Table rows={open} columns={[{ key: 'n', label: T.notif, render: n => <b>{n.notification}</b> }, { key: 'e', label: T.eq, render: n => eqName(n.equipment) }, { key: 't', label: T.type, render: n => <span className="text-xs">{n.type}</span> }, { key: 'd', label: T.damage, render: n => n.damageCode }, { key: 'r', label: S.pos.opened, render: n => dd(n.reportedOn) }, { key: 's', label: '', render: n => <Badge value={n.status} /> }, { key: 'x', label: '', render: n => (n.status === ST.Open ? <Button size="sm" variant="primary" onClick={() => order(n)}>{T.order}</Button> : null) }]} /></Card>
        <Card title={T.orders}><Table rows={moRows} maxHeight="420px" columns={[{ key: 'o', label: '#', render: m => <b>{m.order}</b> }, { key: 'e', label: T.eq, render: m => eqName(m.equipment) }, { key: 'p', label: T.planned, numeric: true, render: m => money(m.plannedCost) }, { key: 'a', label: T.actual, numeric: true, render: m => money(m.actualCost) }, { key: 't', label: T.settle, render: m => m.settleTo }, { key: 's', label: '', render: m => <Badge value={m.status} /> }, { key: 'x', label: '', render: m => (m.status === ST.Released || m.status === ST.TechnicallyComplete ? <Button size="sm" onClick={() => close(m)}>{T.close}</Button> : null) }]} /></Card>
      </div>
      <Card className="mt-3" title={T.eq}><Table rows={eqRows} columns={[{ key: 'e', label: '#', render: e => e.equipment }, { key: 'd', label: S.proj.desc, render: e => e.description }, { key: 'm', label: T.make, render: e => e.make }, { key: 'h', label: T.hours, numeric: true, render: e => num(e.hourMeter) }, { key: 's', label: T.status, render: e => <Badge value={e.status} /> }]} /></Card>
    </>
  )
}
