import { useState } from 'react'
import { S } from '../../strings'
import { fmcustRows } from '../../data/fmcust'
import { meterRows, type MeterReading } from '../../data/meter'
import { camRows, type FacilityInvoice } from '../../data/cam'
import { addDoc, audit, commit, toast, useStore } from '../../store/session'
import { formulas, ruleParam, runGuards, type CheckResult } from '../../lib/rules'
import { fill, lakh, money, num, sum } from '../../lib/format'
import { Badge, Button, Card, Grid, Input, RuleBox, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

const name = (c: string) => fmcustRows.find(x => x.fmCustomer === c)?.name ?? c
export function Facility() {
  useStore()
  const T = S.fm
  const [res, setRes] = useState<CheckResult[]>([])
  const [fix, setFix] = useState<Record<string, string>>({})
  const suspect = meterRows.filter(m => m.status === ST.Suspect)
  const threshold = ruleParam('cam', 'facilityGst', 'threshold')
  const recompute = (i: FacilityInvoice) => {
    const c = fmcustRows.find(x => x.fmCustomer === i.fmCustomer)!; const eb = meterRows.find(m => m.fmCustomer === c.fmCustomer && m.meter === ST.EB); const dg = meterRows.find(m => m.fmCustomer === c.fmCustomer && m.meter === ST.DG)
    const f = formulas('cam', { area: c.areaSqFt, ebUnits: Math.max(0, eb?.units ?? 0), dgUnits: dg?.units ?? 0, overdue: 0, daysLate: 0 })
    i.cam = Math.round(f.cam); i.electricityUnits = Math.max(0, eb?.units ?? 0); i.electricity = Math.round(f.eb); i.dgUnits = dg?.units ?? 0; i.dg = Math.round(f.dg)
    const base = i.cam + i.parking; i.gst = base > threshold ? Math.round(base * ruleParam('cam', 'facilityGst', 'ratePct') / 100) : 0
    i.total = i.cam + i.electricity + i.dg + i.parking + i.latePaymentInterest + i.gst
  }
  const correct = (m: MeterReading) => {
    const v = Number(fix[m.reading]); if (!v) return; const draft = { ...m, current: v }
    const r = runGuards('meter', 'save', draft); setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    m.current = v; m.units = v - m.previous; m.status = ST.Valid
    const inv = camRows.find(i => i.fmCustomer === m.fmCustomer); if (inv) { recompute(inv); inv.status = ST.Draft }
    audit(T.fix, m.reading, String(v)); commit(); toast(fill(T.corrected, { c: name(m.fmCustomer) }))
  }
  const release = () => {
    let n = 0, b = 0
    for (const i of camRows.filter(x => x.status === ST.Draft || x.status === ST.BillingBlock)) {
      const r = runGuards('cam', 'release', i); if (r.some(x => x.ok === false)) { i.status = ST.BillingBlock; b++; continue }
      recompute(i); i.status = ST.Released; n++
    }
    setRes(runGuards('cam', 'bill', {}, { base: camRows[0].cam + camRows[0].parking })); addDoc(S.docType.camInvoice, 'FMRUN-' + camRows[0].month, camRows[0].month, `${n}`, 'SD'); commit(); toast(fill(T.releasedN, { n, b }), b ? 'warn' : 'ok')
  }
  return (
    <>
      <WorkbenchHeader wb="facility" actions={<Button variant="primary" onClick={release}>{T.release}</Button>} />
      <Grid cols={4}>
        <StatCard label={T.customers} value={fmcustRows.length} /><StatCard label={T.readings} value={meterRows.length} hint={`${suspect.length} ${ST.Suspect.toLowerCase()}`} />
        <StatCard label={T.total} value={lakh(sum(camRows, i => i.total))} /><StatCard label={T.exempt} value={camRows.filter(i => !i.gst).length} hint={`${camRows.filter(i => i.gst).length} · ${T.taxed}`} />
      </Grid>
      {res.length > 0 && <Card className="mt-3">{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</Card>}
      <Card className="mt-3" title={T.suspect}><Table rows={suspect} empty="—" columns={[
        { key: 'r', label: T.reading, render: m => <b>{m.reading}</b> }, { key: 'c', label: S.col.cust, render: m => name(m.fmCustomer) }, { key: 'm', label: T.meter, render: m => m.meter },
        { key: 'p', label: T.prev, numeric: true, render: m => num(m.previous) }, { key: 'u', label: T.curr, numeric: true, render: m => num(m.current) }, { key: 'n', label: T.units, numeric: true, render: m => num(m.units) },
        { key: 'f', label: T.fix, render: m => <span className="flex gap-1"><Input className="!w-28" type="number" value={fix[m.reading] ?? ''} onChange={e => setFix(x => ({ ...x, [m.reading]: e.target.value }))} /><Button size="sm" onClick={() => correct(m)}>{T.fix}</Button></span> }]} /></Card>
      <Card className="mt-3" title={fill(T.camRun, { m: camRows[0]?.month ?? '' })}><Table rows={camRows} maxHeight="480px" rowTone={i => (i.status === ST.BillingBlock ? 'bad' : '')} columns={[
        { key: 'i', label: S.docType.invoice, render: i => <b>{i.invoice}</b> }, { key: 'c', label: S.col.cust, render: i => name(i.fmCustomer) }, { key: 'a', label: T.cam, numeric: true, render: i => money(i.cam) },
        { key: 'e', label: T.eb, numeric: true, render: i => money(i.electricity) }, { key: 'd', label: T.dg, numeric: true, render: i => money(i.dg) }, { key: 'l', label: T.lpf, numeric: true, render: i => money(i.latePaymentInterest) },
        { key: 'g', label: T.gst, numeric: true, render: i => (i.gst ? money(i.gst) : <span className="text-xs text-subtle">{T.exempt}</span>) }, { key: 't', label: T.total, numeric: true, render: i => money(i.total) }, { key: 's', label: T.status, render: i => <Badge value={i.status} /> }]} /></Card>
    </>
  )
}
