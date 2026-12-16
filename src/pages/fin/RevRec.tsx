import { useState } from 'react'
import { S } from '../../strings'
import { months } from '../../data/demo'
import { revrecRows } from '../../data/revrec'
import { bookingRows } from '../../data/booking'
import { addDoc, commit, toast, useStore } from '../../store/session'
import { formulas, ruleParam, runGuards, type CheckResult } from '../../lib/rules'
import { ACTIVE_BOOKING } from '../../lib/realestate'
import { fill, lakh, num, sum } from '../../lib/format'
import { Badge, Button, Card, Grid, Notice, RuleBox, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

export function RevRec() {
  useStore()
  const T = S.rev
  const [res, setRes] = useState<CheckResult[]>([])
  const minReal = ruleParam('revrec', 'pocThreshold', 'minRealisedPct')
  const calc = (r: typeof revrecRows[number]) => {
    if (r.method !== ST.POCIndAS115OverTime) return { eligible: r.soldValue, excluded: 0, rev: r.revenueToDate }
    const bks = bookingRows.filter(b => b.unit.startsWith(r.tower + '-') && ACTIVE_BOOKING.has(b.status) && b.agreementStatus !== ST.NotExecuted)
    const ok = bks.filter(b => b.received / b.totalConsideration * 100 >= minReal)
    const f = formulas('revrec', { costIncurred: r.costIncurred, estimatedCost: r.estimatedCost, eligibleValue: sum(ok, b => b.agreementValue) })
    return { eligible: sum(ok, b => b.agreementValue), excluded: bks.length - ok.length, rev: f.poc >= ruleParam('revrec', 'pocThreshold', 'minPoc') ? f.revenue : 0 }
  }
  const simulate = () => { const out: CheckResult[] = []; for (const r of revrecRows) { const c = calc(r); out.push(...runGuards('revrec', 'post', r)); r.revenueToDate = Math.round(c.rev); r.revenueThisPeriod = Math.max(0, r.revenueToDate - r.revenueBookedEarlier) } setRes(out); commit() }
  const post = () => { simulate(); const amt = sum(revrecRows, r => r.revenueThisPeriod); revrecRows.forEach(r => { r.status = ST.Posted; r.revenueBookedEarlier = r.revenueToDate; r.revenueThisPeriod = 0 }); addDoc(S.docType.revenue, 'RR-' + revrecRows.length, months[months.length - 1], lakh(amt), 'FI'); commit(); toast(fill(T.posted, { amt: lakh(amt), n: revrecRows.length })) }
  return (
    <>
      <WorkbenchHeader wb="revrec" actions={<><Button onClick={simulate}>{T.simulate}</Button><Button variant="primary" onClick={post}>{T.post}</Button></>} />
      <Notice>{T.note}</Notice>
      <Grid cols={3}><StatCard label={T.toDate} value={lakh(sum(revrecRows, r => r.revenueToDate))} /><StatCard label={T.period} value={lakh(sum(revrecRows, r => r.revenueThisPeriod))} tone="up" /><StatCard label={T.sold} value={lakh(sum(revrecRows, r => r.soldValue))} /></Grid>
      {res.length > 0 && <Card className="mt-3">{res.map((r, i) => <RuleBox key={i} r={{ ...r, title: `${revrecRows[i]?.tower ?? ''} · ${r.title}` }} />)}</Card>}
      <Card className="mt-3"><Table rows={revrecRows} columns={[
        { key: 't', label: T.tower, render: r => <b>{r.tower}</b> }, { key: 'm', label: T.method, render: r => <span className="text-xs">{r.method}</span> }, { key: 'e', label: T.est, numeric: true, render: r => lakh(r.estimatedCost) }, { key: 'i', label: T.incurred, numeric: true, render: r => lakh(r.costIncurred) },
        { key: 'p', label: T.poc, numeric: true, render: r => `${num(r.poc)}%` }, { key: 's', label: T.sold, numeric: true, render: r => lakh(r.soldValue) }, { key: 'l', label: T.eligible, numeric: true, render: r => { const c = calc(r); return <>{lakh(c.eligible)}{c.excluded ? <div className="text-xs text-warn">{fill(T.excluded, { n: c.excluded })}</div> : null}</> } },
        { key: 'r', label: T.toDate, numeric: true, render: r => lakh(r.revenueToDate) }, { key: 'b', label: T.earlier, numeric: true, render: r => lakh(r.revenueBookedEarlier) }, { key: 'n', label: T.period, numeric: true, render: r => <b>{lakh(r.revenueThisPeriod)}</b> }, { key: 'st', label: T.status, render: r => <Badge value={r.status} /> }]} /></Card>
    </>
  )
}
