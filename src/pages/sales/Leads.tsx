import { useState } from 'react'
import { S } from '../../strings'
import { leadRows, type Lead } from '../../data/lead'
import { channelRows } from '../../data/channel'
import { visitRows } from '../../data/visit'
import { bookingRows } from '../../data/booking'
import { preSalesTeam, salesManagers } from '../../data/demo'
import { addDoc, audit, commit, session, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { nextNumber, runGuards, type CheckResult } from '../../lib/rules'
import { dd, fill, lakh, money, today } from '../../lib/format'
import { Badge, Button, Card, Field, FormGrid, HBars, Input, RuleBox, Select, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

const STAGES = [ST.New, ST.Contacted, ST.Prospect, ST.SiteVisitPlanned, ST.SiteVisitDone, ST.Negotiation, ST.Booked, ST.FutureProspect, ST.NotInterested, ST.DormantPool] as string[]
const CONFIGS = [ST.N3BHKPlusStudy, ST.N4BHK, ST.Penthouse, ST.VillaPlot300SqYd, ST.VillaPlot500SqYd] as string[]
const TIMELINES = [ST.Immediate, ST.N03Months, ST.N36Months, ST.N612Months, ST.InvestorNoHurry] as string[]
let rr = 0
export function Leads() {
  useStore()
  const T = S.lead
  const [res, setRes] = useState<CheckResult[]>([])
  const [f, setF] = useState({ name: '', mobile: '', src: channelRows[0].source, config: '', budget: '', timeline: '' })
  const [stageF, setStageF] = useState('')
  const leads = leadRows.filter(l => inProject(l.projectInterest))
  const temp = (budget: number, tl: string) => (!budget ? ST.Cold : tl === ST.Immediate || tl === ST.N03Months ? ST.Hot : tl === ST.InvestorNoHurry ? ST.Cold : ST.Warm)
  const create = () => {
    if (!f.name || !f.mobile) { toast(S.book.missing, 'bad'); return }
    const draft = { leadId: '', mobile: f.mobile, source: f.src }
    const r = runGuards('lead', 'save', draft); setRes(r)
    const dup = r.find(x => x.ok === false && x.id === 'R-CR-01')
    if (dup) { const ex = leadRows.find(l => l.mobile === f.mobile)!; ex.merged = [...(ex.merged ?? []), f.src]; ex.lastActivity = today(); audit(T.merged, ex.leadId, f.src); commit(); toast(fill(T.merged, { id: ex.leadId }), 'warn'); return }
    const owner = preSalesTeam[rr++ % preSalesTeam.length]
    const l: Lead = { leadId: nextNumber('lead'), name: f.name, mobile: f.mobile, eMail: '', source: f.src, projectInterest: f.config.startsWith('Villa') ? '1102' : '1101', configuration: f.config, budget: Number(f.budget) || 0, timeline: f.timeline, temperature: temp(Number(f.budget), f.timeline), owner, firstContactMinutes: 0, attempts: 0, lastActivity: today(), stage: ST.New, createdBy: session.role, createdOn: today(), changedOn: today() }
    leadRows.unshift(l); addDoc(S.docType.lead, l.leadId, f.src, l.name, 'CRM'); commit(); toast(fill(T.created, { id: l.leadId, owner, temp: l.temperature }))
    setF(p => ({ ...p, name: '', mobile: '' }))
  }
  const call = (l: Lead, connected: boolean) => {
    l.attempts = Math.min(3, l.attempts + 1); l.lastActivity = today(); if (!l.firstContactMinutes) l.firstContactMinutes = 9
    if (connected) { l.stage = ST.Contacted; toast(fill(T.called, { id: l.leadId })) }
    else if (l.attempts >= 3) { l.stage = ST.FutureProspect; toast(T.toFuture, 'warn') } else toast(fill(T.attempt, { n: l.attempts }), 'warn')
    setRes(runGuards('lead', 'flag', l)); commit()
  }
  const advance = (l: Lead, to: string) => {
    const r = runGuards('lead', 'advance', l, { to }); setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    if (to === ST.SiteVisitPlanned) { const sv = nextNumber('visit'); visitRows.unshift({ visitId: sv, lead: l.leadId, project: l.projectInterest, visitDate: today(), time: '11:00', pickUpArranged: ST.No, whatsappPinSent: ST.Yes, preSalesOwner: l.owner, salesManager: salesManagers[0], feedback: '', status: ST.Planned, createdBy: session.role, createdOn: today(), changedOn: today() }); addDoc(S.docType.siteVisit, sv, l.leadId, l.name, 'CRM'); toast(fill(T.visitDone, { sv })) }
    l.stage = to; l.lastActivity = today(); l.temperature = temp(l.budget, l.timeline); audit(T.advance, l.leadId, to); commit(); if (to !== ST.SiteVisitPlanned) toast(fill(T.moved, { id: l.leadId, st: to }))
  }
  const release = () => { const d = leadRows.filter(l => runGuards('lead', 'flag', l, {}, false).some(r => r.id === 'R-CR-11' && r.ok === false)); d.forEach(l => { l.stage = ST.DormantPool; l.owner = '' }); commit(); toast(fill(T.releasedN, { n: d.length })) }
  const inbox = leads.filter(l => l.stage === ST.New)
  const srcStats = channelRows.map(c => { const ls = leads.filter(l => l.source === c.source); const bk = ls.filter(l => l.stage === ST.Booked).length; return { c, n: ls.length, bk } })
  const shown = leads.filter(l => !stageF || l.stage === stageF)
  const slaCell = (l: Lead) => { const r = runGuards('lead', 'flag', l, {}, false).find(x => x.id === 'R-CR-03'); return r && r.ok !== true ? <span className={`text-xs ${r.ok === false ? 'text-bad' : 'text-warn'}`}>{r.msg}</span> : <span className="text-xs text-ok">{l.firstContactMinutes} min</span> }
  const conflicts = leads.filter(l => runGuards('lead', 'save', l, {}, false).some(r => r.id === 'R-CR-09' && r.ok === 'warn'))
  return (
    <>
      <WorkbenchHeader wb="leads" actions={<Button onClick={release}>{T.release}</Button>} />
      <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Card title={T.funnel}><HBars items={STAGES.map(s => ({ label: s, value: leads.filter(l => l.stage === s).length, tone: s === ST.Booked ? 'ok' : s === ST.DormantPool || s === ST.NotInterested ? 'mute' : undefined }))} /></Card>
        <Card title={T.bySource}><Table rows={srcStats} columns={[{ key: 's', label: T.source, render: x => x.c.source }, { key: 'n', label: T.leads, numeric: true, render: x => x.n }, { key: 'b', label: T.booked, numeric: true, render: x => x.bk }, { key: 'c', label: T.cpl, numeric: true, render: x => money(x.c.costPerLead) }, { key: 'k', label: T.costBooking, numeric: true, render: x => (x.bk ? lakh(x.c.costPerLead * x.n / x.bk) : '—') }]} />
          <p className="mt-1 text-xs text-subtle">{bookingRows.length} {S.docType.booking.toLowerCase()}s</p></Card>
      </div>
      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Card title={T.capture}>
          <FormGrid>
            <Field label={T.name}><Input value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} /></Field>
            <Field label={T.mobile}><Input value={f.mobile} onChange={e => setF(p => ({ ...p, mobile: e.target.value }))} placeholder="+91 9…" /></Field>
            <Field label={T.src}><Select value={f.src} onChange={e => setF(p => ({ ...p, src: e.target.value }))} options={channelRows.map(c => c.source)} /></Field>
            <Field label={T.config}><Select value={f.config} onChange={e => setF(p => ({ ...p, config: e.target.value }))} options={['', ...CONFIGS]} /></Field>
            <Field label={T.budget}><Input type="number" value={f.budget} onChange={e => setF(p => ({ ...p, budget: e.target.value }))} /></Field>
            <Field label={T.timeline}><Select value={f.timeline} onChange={e => setF(p => ({ ...p, timeline: e.target.value }))} options={['', ...TIMELINES]} /></Field>
          </FormGrid>
          <Button className="mt-3" variant="primary" onClick={create}>{T.save}</Button>
          <div className="mt-2">{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</div>
        </Card>
        <Card title={`${T.inbox} (${inbox.length})`}><Table rows={inbox} maxHeight="340px" columns={[
          { key: 'i', label: '#', render: l => <b>{l.leadId}</b> }, { key: 'n', label: T.name.replace(' *', ''), render: l => l.name }, { key: 's', label: T.source, render: l => <span className="text-xs">{l.source}{l.merged?.length ? ` +${l.merged.length}` : ''}</span> },
          { key: 'o', label: T.owner, render: l => <span className="text-xs">{l.owner}</span> }, { key: 'l', label: T.sla, render: slaCell },
          { key: 'x', label: '', nowrap: true, render: l => <span className="flex gap-1"><Button size="sm" variant="primary" onClick={() => call(l, true)}>{T.connected}</Button><Button size="sm" onClick={() => call(l, false)}>{T.noAnswer}</Button></span> }]} /></Card>
      </div>
      {conflicts.length > 0 && <Card className="mt-3" title={T.conflicts}>{conflicts.slice(0, 4).map(l => <RuleBox key={l.leadId} r={{ ...runGuards('lead', 'save', l, {}, false).find(r => r.id === 'R-CR-09')!, title: `${l.leadId} · ${l.name} · ${l.source}` }} />)}</Card>}
      <Card className="mt-3" title={T.pipeline} right={<Select className="!w-auto" value={stageF} onChange={e => setStageF(e.target.value)} options={[{ value: '', label: T.all }, ...STAGES]} />}>
        <Table rows={shown} maxHeight="460px" columns={[
          { key: 'i', label: '#', render: l => <b>{l.leadId}</b> }, { key: 'n', label: T.name.replace(' *', ''), render: l => l.name }, { key: 'c', label: T.config, render: l => <span className="text-xs">{l.configuration || '—'}</span> },
          { key: 'b', label: T.budget, numeric: true, render: l => (l.budget ? lakh(l.budget) : '—') }, { key: 't', label: T.temp, render: l => <Badge value={l.temperature} tone={l.temperature === ST.Hot ? 'ok' : l.temperature === ST.Warm ? 'warn' : 'mute'} /> },
          { key: 'a', label: T.last, render: l => dd(l.lastActivity) }, { key: 's', label: T.stage, render: l => <Badge value={l.stage} /> },
          { key: 'x', label: T.advance, render: l => <Select className="!min-h-[28px] !py-0 text-xs" value="" onChange={e => e.target.value && advance(l, e.target.value)} options={[{ value: '', label: '…' }, ...STAGES.filter(s => s !== l.stage && s !== ST.Booked && s !== ST.DormantPool)]} /> }]} />
      </Card>
    </>
  )
}
