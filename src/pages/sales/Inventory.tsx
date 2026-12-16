import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { S } from '../../strings'
import { unitRows, type Unit } from '../../data/unit'
import { towerRows } from '../../data/tower'
import { audit, commit, session, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { runGuards, ruleParam } from '../../lib/rules'
import { costSheet, bookingOfUnit } from '../../lib/realestate'
import { addDays, dd, fill, lakh, money, num, sum, today } from '../../lib/format'
import { Badge, Button, Card, Field, Grid, Input, ReadOnly, RuleBox, StatCard, Tabs } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'
import { listingPhotos } from '../../components/art/media'
import type { CheckResult } from '../../lib/rules'

const CELL: Record<string, string> = {
  [ST.Available]: 'border-primary-soft bg-surface text-ink hover:border-primary',
  [ST.Hold]: 'border-warn/50 bg-warn/15 text-warn',
  [ST.Blocked]: 'border-line bg-line/60 text-subtle line-through',
  [ST.Booked]: 'border-sage-ink/40 bg-sage text-sage-ink',
  [ST.Sold]: 'border-dark/30 bg-dark-2 text-white',
  [ST.Registered]: 'border-dark bg-dark text-sage',
  [ST.Possession]: 'border-ok/60 bg-ok/80 text-white',
}
export function Inventory() {
  useStore()
  const T = S.inv; const nav = useNavigate()
  const towers = towerRows.filter(t => inProject(t.project))
  const [tw, setTw] = useState(towers[0]?.tower ?? '')
  const [sel, setSel] = useState<Unit | null>(null)
  const [hours, setHours] = useState(String(ruleParam('unit', 'holdAllowed', 'maxHours')))
  const [res, setRes] = useState<CheckResult[]>([])
  const units = unitRows.filter(u => u.tower === tw)
  const all = unitRows.filter(u => inProject(u.project))
  const avail = all.filter(u => u.status === ST.Available)
  const expired = unitRows.filter(u => u.status === ST.Hold && u.holdTill < today())
  const floors = [...new Set(units.map(u => u.floor))].sort((a, b) => b - a)
  const hold = (u: Unit) => {
    const r = runGuards('unit', 'hold', u, { hours: Number(hours) }); setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    u.status = ST.Hold; u.holdTill = addDays(today(), Math.ceil(Number(hours) / 24)); u.heldBy = session.role; u.changedOn = today(); audit(ST.Hold, u.unit, u.holdTill)
    commit(); toast(fill(T.held, { unit: u.unit, d: dd(u.holdTill) }))
  }
  const release = () => { expired.forEach(u => { u.status = ST.Available; u.holdTill = ''; u.heldBy = ''; audit(T.releaseHolds, u.unit) }); commit(); toast(expired.length ? fill(T.released, { n: expired.length }) : T.noExpired, expired.length ? 'ok' : 'warn') }
  const cs = sel ? costSheet(sel) : null; const bk = sel ? bookingOfUnit(sel.unit) : undefined
  return (
    <>
      <WorkbenchHeader wb="inventory" actions={<Button onClick={release}>{T.releaseHolds}{expired.length ? ` (${expired.length})` : ''}</Button>} />
      <Grid cols={4}>
        <StatCard label={T.units} value={num(all.filter(u => u.status !== ST.Blocked).length)} />
        <StatCard label={T.available} value={num(avail.length)} hint={fill(T.holds, { n: all.filter(u => u.status === ST.Hold).length })} />
        <StatCard label={T.sold} value={num(all.filter(u => [ST.Booked, ST.Sold, ST.Registered, ST.Possession].includes(u.status as never)).length)} tone="up" />
        <StatCard label={T.unsold} value={lakh(sum(avail, u => costSheet(u).agreementValue))} hint={T.unsoldHint} />
      </Grid>
      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <Tabs tabs={towers.map(t => ({ key: t.tower, label: `${t.tower} · ${t.configuration} · ${t.constructionStage}` }))} value={tw} onChange={k => { setTw(k); setSel(null); setRes([]) }} />
          <div className="mb-2 flex flex-wrap gap-2 text-xs">{Object.keys(CELL).map(k => <span key={k} className={`rounded-[6px] border px-2 py-0.5 ${CELL[k]}`}>{k}</span>)}</div>
          <div className="max-h-[560px] overflow-auto">
            {floors.map(f => (
              <div key={f} className="flex items-center gap-1.5 py-[3px]">
                <span className="w-10 flex-none text-right text-[11px] text-subtle">{f ? `${T.floor} ${f}` : ''}</span>
                <div className="flex flex-1 flex-wrap gap-1.5">{units.filter(u => u.floor === f).map(u => (
                  <button key={u.unit} type="button" onClick={() => { setSel(u); setRes([]) }} title={`${u.unit} · ${u.status}`}
                    className={`min-w-[74px] flex-1 rounded-[7px] border px-1.5 py-1 text-left text-[11px] transition ${CELL[u.status] ?? ''} ${sel?.unit === u.unit ? 'outline outline-2 outline-offset-1 outline-primary' : ''} ${u.status === ST.Hold && u.holdTill < today() ? 'ring-1 ring-bad' : ''}`}>
                    <b className="block">{u.unit.split('-').slice(-1)[0]}</b><span className="opacity-80">{u.facing}</span>
                  </button>))}</div>
              </div>))}
          </div>
        </Card>
        <Card title={sel ? fill(T.unit, { unit: sel.unit }) : T.price} right={sel && <Badge value={sel.status} />}>
          {listingPhotos[sel?.tower ?? tw] && <img src={listingPhotos[sel?.tower ?? tw].src} alt={listingPhotos[sel?.tower ?? tw].alt} className="mb-3 h-36 w-full rounded-ctl object-cover" />}
          {!sel || !cs ? <p className="text-subtle">{T.pick}</p> : <>
            <div className="grid grid-cols-2 gap-x-4">
              <Field label={T.type}><ReadOnly>{sel.type}</ReadOnly></Field><Field label={T.facing}><ReadOnly>{sel.facing}</ReadOnly></Field>
              <Field label={T.carpet}><ReadOnly>{fill(T.sqft, { n: num(sel.carpetAreaSqFt) })}</ReadOnly></Field><Field label={T.super}><ReadOnly>{fill(T.sqft, { n: num(sel.superAreaSqFt) })}</ReadOnly></Field>
              <Field label={T.parking}><ReadOnly>{fill(T.slots, { n: sel.coveredParking })}</ReadOnly></Field>
              {sel.status === ST.Hold ? <Field label={T.holdTill}><ReadOnly>{dd(sel.holdTill)}</ReadOnly></Field> : bk ? <Field label={T.bookedBy}><ReadOnly>{bk.salesOrder}</ReadOnly></Field> : <span />}
            </div>
            <div className="mt-3 rounded-ctl bg-peach p-3">
              {[[S.book.basic, cs.basic], [S.book.plc, cs.plc], [S.book.parking, cs.parking], [S.book.other, cs.other]].map(([l, v]) => <div key={String(l)} className="flex justify-between text-[13px]"><span>{l}</span><span className="tabular-nums">{money(v)}</span></div>)}
              <div className="mt-1 flex justify-between border-t border-line pt-1 font-semibold"><span>{S.book.agreement}</span><span className="tabular-nums">{money(cs.agreementValue)}</span></div>
              <div className="flex justify-between text-[13px]"><span>{fill(S.book.gst, { p: cs.gstPct })}</span><span className="tabular-nums">{money(cs.gst)}</span></div>
              <div className="mt-1 flex justify-between font-display text-[22px] font-semibold"><span>{S.book.total}</span><span>{lakh(cs.total)}</span></div>
            </div>
            {res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
            {(sel.status === ST.Available || sel.status === ST.Hold) && <div className="mt-3 flex flex-wrap items-end gap-2">
              <Field label={T.hours}><Input type="number" value={hours} onChange={e => setHours(e.target.value)} className="!w-24" /></Field>
              <Button onClick={() => hold(sel)}>{T.hold}</Button>
              <Button variant="primary" onClick={() => nav(`/w/booking?unit=${encodeURIComponent(sel.unit)}`)}>{T.book}</Button>
            </div>}
          </>}
        </Card>
      </div>
    </>
  )
}
