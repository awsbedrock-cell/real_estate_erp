import { useState } from 'react'
import { S } from '../../strings'
import { possessionRows, type Possession as Pos } from '../../data/possession'
import { ocRows } from '../../data/oc'
import { inspectRows } from '../../data/inspect'
import { bookingRows } from '../../data/booking'
import { custRows } from '../../data/cust'
import { ticketRows } from '../../data/ticket'
import { unitRows } from '../../data/unit'
import { addDoc, audit, commit, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { isFlagged, runGuards, type CheckResult } from '../../lib/rules'
import { postReceipt } from '../../lib/realestate'
import { dd, fill, today } from '../../lib/format'
import { Badge, Button, Card, Grid, RuleBox, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

const name = (c: string) => custRows.find(x => x.customer === c)?.name ?? c
export function Possession() {
  useStore()
  const T = S.pos
  const [res, setRes] = useState<CheckResult[]>([])
  const rows = possessionRows.filter(p => inProject(unitRows.find(u => u.unit === p.unit)?.project))
  const bookingOf = (p: Pos) => bookingRows.find(b => b.unit === p.unit && b.customer === p.customer)
  const handover = (p: Pos) => {
    const r = [...runGuards('possession', 'offer', p), ...runGuards('possession', 'handover', p)]; setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    p.status = ST.HandedOver; p.handoverDate = today(); const b = bookingOf(p); if (b) b.status = ST.Possession; const u = unitRows.find(x => x.unit === p.unit); if (u) u.status = ST.Possession
    const no = 'PL-' + p.possession.slice(3); addDoc(S.docType.handover, no, p.unit, name(p.customer), 'SD'); commit(); toast(fill(T.handed, { unit: p.unit, no }))
  }
  const closeSnags = (p: Pos) => { const i = inspectRows.find(x => x.unit === p.unit); if (i) { i.snagsClosed = i.snagsFound; i.clearance = ST.Cleared; i.status = ST.Cleared } p.inspection = ST.Cleared; if (p.status === ST.Offered && p.duesCleared === ST.Yes) p.status = ST.Ready; audit(T.clearSnags, p.unit); commit(); toast(fill(T.snagsClosed, { unit: p.unit })) }
  const clearDues = (p: Pos) => { const b = bookingOf(p); if (b && b.billed > b.received) postReceipt(b, b.billed - b.received + b.interestDue, ST.RTGS); p.duesCleared = ST.Yes; if (p.status === ST.Offered && p.inspection === ST.Cleared) p.status = ST.Ready; commit(); toast(fill(T.duesDone, { unit: p.unit })) }
  const registry = (p: Pos) => { p.registry = ST.Done; audit(T.registryDone, p.unit); commit(); toast(fill(T.registered, { unit: p.unit })) }
  const offerTowerA = () => { const r = runGuards('possession', 'offer', { unit: unitRows.find(u => u.tower === 'T-A')?.unit ?? '' }); setRes(r); commit(); if (r.some(x => x.ok === false)) toast(T.ocMissing, 'bad') }
  return (
    <>
      <WorkbenchHeader wb="possession" actions={<Button onClick={offerTowerA}>{T.offerTowerA}</Button>} />
      <Grid cols={4}>
        <StatCard label={T.kpiOffered} value={rows.length} /><StatCard label={T.kpiHanded} value={rows.filter(p => p.status === ST.HandedOver).length} tone="up" />
        <StatCard label={T.kpiReady} value={rows.filter(p => p.status === ST.Ready).length} /><StatCard label={T.kpiOverdue} value={rows.filter(p => p.status === ST.Overdue).length} tone="dn" />
      </Grid>
      {res.length > 0 && <Card className="mt-3">{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</Card>}
      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
        <Card title={T.oc}><Table rows={ocRows} columns={[{ key: 't', label: T.tower, render: o => <b>{o.tower}</b> }, { key: 'a', label: T.authority, render: o => o.authority }, { key: 'r', label: T.received, render: o => dd(o.receivedOn) }, { key: 's', label: '', render: o => <Badge value={o.status} /> }]} /></Card>
        <Card title={T.list}><Table rows={rows} rowTone={p => (p.status === ST.Overdue ? 'bad' : '')} columns={[
          { key: 'u', label: T.unit, render: p => <b>{p.unit}</b> }, { key: 'c', label: T.cust, render: p => name(p.customer) }, { key: 'o', label: T.offer, render: p => dd(p.offerLetterDate) },
          { key: 'd', label: T.dues, render: p => p.duesCleared === ST.Yes ? <Badge value={ST.Cleared} /> : <Button size="sm" onClick={() => clearDues(p)}>{T.clearDues}</Button> },
          { key: 'n', label: T.snags, render: p => p.inspection === ST.Cleared ? <Badge value={ST.Cleared} /> : <Button size="sm" onClick={() => closeSnags(p)}>{T.clearSnags}</Button> },
          { key: 'r', label: T.registry, render: p => p.registry === ST.Done ? <Badge value={ST.Done} /> : <Button size="sm" onClick={() => registry(p)}>{T.registryDone}</Button> },
          { key: 's', label: '', render: p => <Badge value={p.status} /> },
          { key: 'x', label: '', render: p => p.status !== ST.HandedOver ? <Button size="sm" variant="primary" onClick={() => handover(p)}>{T.handover}</Button> : <span className="text-xs text-subtle">{dd(p.handoverDate)}</span> }]} /></Card>
      </div>
      <Card className="mt-3" title={T.tickets}><Table rows={ticketRows} maxHeight="320px" rowTone={t => (isFlagged('ticket', t as never) ? 'warn' : '')} columns={[
        { key: 't', label: T.ticket, render: t => <b>{t.ticket}</b> }, { key: 'c', label: T.cust, render: t => name(t.customer) }, { key: 'g', label: T.category, render: t => t.category }, { key: 'h', label: S.lead.src, render: t => t.channel },
        { key: 'p', label: T.priority, render: t => t.priority }, { key: 'o', label: T.opened, render: t => dd(t.openedOn) }, { key: 'l', label: T.sla, render: t => { const r = runGuards('ticket', 'flag', t, {}, false)[0]; return r && r.ok === false ? <span className="text-xs text-bad">{r.msg}</span> : <span className="text-xs">{t.slaHours} h</span> } },
        { key: 's', label: '', render: t => <Badge value={t.status} /> }]} /></Card>
    </>
  )
}
