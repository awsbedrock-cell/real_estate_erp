import { useState } from 'react'
import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { session, useStore } from '../../store/session'
import { activeBookings, liveKpis } from '../../lib/kpis'
import { fill, lakh, num, sum, today } from '../../lib/format'
import { bookingRows } from '../../data/booking'
import { unitRows } from '../../data/unit'
import { towerRows } from '../../data/tower'
import { rcptRows } from '../../data/rcpt'
import { checklistRows } from '../../data/checklist'
import { possalesRows } from '../../data/possales'
import { meterRows } from '../../data/meter'
import { apinvRows } from '../../data/apinv'
import { vendRows } from '../../data/vend'
import { landRows } from '../../data/land'
import { tds26Rows } from '../../data/tds26'
import { poRows } from '../../data/po'
import { wbsRows } from '../../data/wbs'
import { possessionRows } from '../../data/possession'
import { rentobjRows } from '../../data/rentobj'
import { infraconRows } from '../../data/infracon'
import { boqRows } from '../../data/boq'
import { months } from '../../data/demo'
import { Badge, Card, LineChart, LinkButton, Progress, StatCard } from '../../components/ui'
import { ST } from '../../data/codes'
import { photos } from '../../components/art/media'

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const monthKey = (m: string) => `20${m.slice(4)}-${String(MON.indexOf(m.slice(0, 3)) + 1).padStart(2, '0')}`
type Alert = { tone: 'bad' | 'warn'; text: string; to: string; rule: string }
export function Overview() {
  useStore()
  const T = S.overview; const k = liveKpis(); const [all, setAll] = useState(false)
  const t = today(); const A: Alert[] = []
  bookingRows.filter(b => b.agreementStatus === ST.NotExecuted && b.status === ST.Booked).forEach(b => A.push({ tone: 'warn', rule: 'R-SD-05', to: '/w/booking', text: fill(T.aRera, { so: b.salesOrder, unit: b.unit }) }))
  bookingRows.filter(b => b.status === ST.CancellationRequested).forEach(b => A.push({ tone: 'bad', rule: 'R-SD-13', to: '/w/changes', text: fill(T.aCancel, { so: b.salesOrder, amt: lakh(b.overdue) }) }))
  const l4 = bookingRows.filter(b => b.dunningLevel === 'L4' && b.status !== ST.CancellationRequested); if (l4.length) A.push({ tone: 'bad', rule: 'R-SD-12', to: '/w/collect', text: fill(T.aL4, { n: l4.length, amt: lakh(sum(l4, b => b.overdue)) }) })
  checklistRows.filter(c => c.status === ST.Submitted).forEach(c => A.push({ tone: 'warn', rule: 'R-SD-07', to: '/w/quality', text: fill(T.aQc, { act: c.activity, c: c.checklist }) }))
  const exp = unitRows.filter(u => u.status === ST.Hold && u.holdTill < t); if (exp.length) A.push({ tone: 'warn', rule: 'R-SD-01', to: '/w/inventory', text: fill(T.aHold, { list: exp.map(u => u.unit).join(', ') }) })
  possalesRows.filter(p => p.status === ST.Disputed || !p.grossSales).forEach(p => A.push({ tone: 'warn', rule: 'R-CL-03', to: '/w/leasing', text: fill(T.aPos, { lc: p.lease }) }))
  const sus = meterRows.filter(m => m.status === ST.Suspect); if (sus.length) A.push({ tone: 'warn', rule: 'R-SD-23', to: '/w/facility', text: fill(T.aMeter, { n: sus.length }) })
  apinvRows.filter(a => a.status !== ST.Paid && vendRows.find(v => v.vendor === a.vendor)?.msmeClass !== ST.Dash && a.msmeDaysTo45 <= 7).forEach(a => A.push({ tone: a.msmeDaysTo45 < 0 ? 'bad' : 'warn', rule: 'R-FI-08', to: '/w/payrun', text: fill(a.msmeDaysTo45 < 0 ? T.aMsmePast : T.aMsme, { inv: a.invoiceDoc, v: vendRows.find(v => v.vendor === a.vendor)?.name ?? '', d: Math.abs(a.msmeDaysTo45) }) }))
  landRows.filter(l => l.ownerCheck === ST.Mismatch).forEach(l => A.push({ tone: 'bad', rule: 'R-FI-11', to: '/w/land', text: fill(T.aLand, { land: l.landId, v: l.village }) }))
  const tds = tds26Rows.filter(x => x.status !== ST.Matched); if (tds.length) A.push({ tone: 'warn', rule: 'R-FI-19', to: '/w/tax', text: fill(T.aTds, { n: tds.length, amt: lakh(sum(tds, x => x.difference)) }) })
  poRows.filter(p => p.status === ST.PendingRelease).forEach(p => A.push({ tone: 'warn', rule: 'R-MM-03', to: '/w/p2p', text: fill(T.aPo, { po: p.po, amt: lakh(p.value) }) }))
  wbsRows.filter(w => w.committed / w.budget >= 0.9).forEach(w => A.push({ tone: w.committed > w.budget ? 'bad' : 'warn', rule: 'R-PS-01', to: '/w/projects', text: fill(T.aBudget, { wbs: w.wbs, p: Math.round(w.committed / w.budget * 100) }) }))
  possessionRows.filter(p => p.status === ST.Overdue).forEach(p => A.push({ tone: 'warn', rule: 'R-SD-19', to: '/w/possession', text: fill(T.aPoss, { unit: p.unit }) }))
  A.sort((a, b) => (a.tone === b.tone ? 0 : a.tone === 'bad' ? -1 : 1))
  const trend = months.map((_, i) => sum(rcptRows.filter(r => r.status === ST.Posted && r.receiptDate.slice(0, 7) === monthKey(months[i])), r => r.amount + r.tds194ia) / 1e7)
  const towers = towerRows.map(tw => { const us = unitRows.filter(u => u.tower === tw.tower); const sold = us.filter(u => [ST.Booked, ST.Sold, ST.Registered, ST.Possession].includes(u.status as never)).length; return { tw, sold, n: us.filter(u => u.status !== ST.Blocked).length } })
  const mall = sum(rentobjRows.filter(r => r.occupancy !== ST.Vacant && r.building === 'GAL-MAIN'), r => r.areaSqFt) / Math.max(1, sum(rentobjRows.filter(r => r.building === 'GAL-MAIN'), r => r.areaSqFt)) * 100
  const infra = sum(boqRows, b => b.executedQty * b.rate) / Math.max(1, infraconRows[0]?.contractValue ?? 1) * 100
  return (
    <>
      <section className="relative mb-3 overflow-hidden rounded-card bg-dark px-5 py-5 text-white shadow-card sm:px-7 sm:py-6">
        <img src={photos.aerial.src} alt={photos.aerial.alt} className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-dark/30" />
        <div className="relative flex flex-wrap items-end gap-4">
          <div className="min-w-0 flex-1">
            <div className="text-[11px] uppercase tracking-[0.22em] text-sage">{fill(T.kicker, { date: today() })}</div>
            <h1 className="mt-1 text-[34px] font-light text-white sm:text-[40px]">{session.company}</h1>
            <p className="mt-1 max-w-[640px] text-[13px] text-white/60">{fill(T.sub, { role: session.role })}</p>
          </div>
          <div className="flex flex-wrap gap-2"><LinkButton to="/w/walker" variant="primary">{T.runScenario}</LinkButton><LinkButton to="/w/booking">{T.book}</LinkButton></div>
        </div>
        <div className="relative mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-ctl bg-white/10 backdrop-blur-sm lg:grid-cols-4">
          {[[T.sales, lakh(k.salesValue), fill(T.salesHint, { n: activeBookings().length })], [T.coll, `${num(Math.round(k.collEff))}%`, fill(T.overdueHint, { amt: lakh(k.overdue) })], [T.inventory, `${num(Math.round(k.sold))}%`, fill(T.invHint, { s: k.soldN, n: k.unitsN })], [T.escrow, `${num(Math.round(k.escrow))}%`, T.escrowHint]].map(([l, v, h]) => (
            <div key={l} className="bg-dark/70 px-4 py-3"><div className="text-[10.5px] uppercase tracking-[0.16em] text-white/55">{l}</div><div className="font-display text-[30px] font-light leading-tight text-white">{v}</div><div className="text-[11.5px] text-white/55">{h}</div></div>))}
        </div>
      </section>
      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Card title={T.attention} right={<Badge value={fill(T.open, { n: A.length })} tone={A.some(a => a.tone === 'bad') ? 'bad' : 'warn'} />}>
          {(all ? A : A.slice(0, 9)).map((a, i) => (
            <Link key={i} to={a.to} className={`mb-1.5 flex items-start gap-2 rounded-ctl border-l-[3px] px-2.5 py-1.5 text-[13px] hover:bg-muted ${a.tone === 'bad' ? 'border-bad bg-bad/[0.05]' : 'border-warn bg-warn/[0.06]'}`}>
              <span className="flex-1">{a.text}</span><code className="text-[11px] text-subtle">{a.rule}</code></Link>))}
          {A.length > 9 && <button type="button" className="text-[13px] font-medium text-primary" onClick={() => setAll(!all)}>{all ? T.less : fill(T.showAll, { n: A.length })}</button>}
        </Card>
        <div className="grid content-start gap-3">
          <Card title={T.trend}><LineChart height={150} series={[{ name: T.trend, values: trend }]} labels={months} format={v => `${v.toFixed(1)} Cr`} /></Card>
          <Card title={T.portfolio}>
            {towers.map(x => <div key={x.tw.tower} className="my-1.5"><div className="flex justify-between text-[12.5px]"><span><b>{x.tw.tower}</b> · {x.tw.configuration} · <span className="text-subtle">{x.tw.constructionStage}</span></span><span>{x.sold}/{x.n}</span></div><Progress value={x.sold} max={x.n} tone="ok" /></div>)}
            <div className="my-1.5"><div className="flex justify-between text-[12.5px]"><span><b>{T.mall}</b></span><span>{num(Math.round(mall))}%</span></div><Progress value={mall} tone="info" /></div>
            <div className="my-1.5"><div className="flex justify-between text-[12.5px]"><span><b>{T.infra}</b></span><span>{num(Math.round(infra))}%</span></div><Progress value={infra} tone="warn" /></div>
          </Card>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label={T.leadSla} value={`${num(Math.round(k.sla))}%`} /><StatCard label={T.interest} value={lakh(k.interest)} />
        <StatCard label={T.tds} value={`${num(Math.round(k.tdsMatched))}%`} /><StatCard label={T.msme} value={`${num(Math.round(k.msme))}%`} />
      </div>
    </>
  )
}
