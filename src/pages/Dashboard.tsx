import { useState } from 'react'
import { Link } from 'react-router-dom'
import { S } from '../strings'
import { useStore } from '../store/session'
import { inProject } from '../store/db'
import { activeBookings, liveKpis } from '../lib/kpis'
import { costSheet } from '../lib/realestate'
import { addDays, crore, daysBetween, fill, lakh, num, sum, today } from '../lib/format'
import { towerRows } from '../data/tower'
import { unitRows } from '../data/unit'
import { leadRows } from '../data/lead'
import { visitRows } from '../data/visit'
import { rcptRows } from '../data/rcpt'
import { demandRows } from '../data/demand'
import { plantRows as projectRows } from '../data/plant'
import { rentobjRows } from '../data/rentobj'
import { months } from '../data/demo'
import { AreaChart, HalfDonut, Icon, Input } from '../components/ui'
import { listingPhotos, photos } from '../components/art/media'
import { PROJECT, ST } from '../data/codes'

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const monthKey = (m: string) => `20${m.slice(4)}-${String(MON.indexOf(m.slice(0, 3)) + 1).padStart(2, '0')}`
const inRange = (d: string, from: number, to: number) => { const a = daysBetween(d, today()); return a >= from && a < to }
const pct = (a: number, b: number) => (b ? Math.round((a / b - 1) * 1000) / 10 : 0)

function Kpi({ label, value, delta, sub }: { label: string; value: string; delta: number; sub: string }) {
  return (
    <div className="rounded-card bg-dark p-4 text-white sm:p-5">
      <div className="text-[13.5px]">{label}</div>
      <div className="mt-2 flex items-center gap-3"><span className="whitespace-nowrap text-[32px] font-light leading-none tracking-tight">{value}</span><span className={`text-xs ${delta >= 0 ? 'text-sage' : 'text-bad'}`}>{delta >= 0 ? '▲' : '▼'} {Math.abs(delta)}%</span></div>
      <div className="mt-2 text-[11.5px] text-white/60">{sub}</div>
    </div>
  )
}
export function Dashboard() {
  useStore()
  const T = S.dash; const k = liveKpis(); const t = today()
  const [q, setQ] = useState('')
  const bks = activeBookings().filter(b => inProject(b.project))
  const salesQ = sum(bks.filter(b => inRange(b.bookingDate, 0, 90)), b => b.agreementValue), salesP = sum(bks.filter(b => inRange(b.bookingDate, 90, 180)), b => b.agreementValue)
  const rc = rcptRows.filter(r => r.status === ST.Posted)
  const collQ = sum(rc.filter(r => inRange(r.receiptDate, 0, 90)), r => r.amount), collP = sum(rc.filter(r => inRange(r.receiptDate, 90, 180)), r => r.amount)
  const nQ = bks.filter(b => inRange(b.bookingDate, 0, 90)).length, nP = bks.filter(b => inRange(b.bookingDate, 90, 180)).length
  const coll = months.map(m => sum(rc.filter(r => r.receiptDate.startsWith(monthKey(m))), r => r.amount + r.tds194ia) / 1e7)
  const dem = months.map(m => sum(demandRows.filter(d => d.invoiceDate.startsWith(monthKey(m))), d => d.total) / 1e7)
  const hi = coll.indexOf(Math.max(...coll))
  const days = Array.from({ length: 30 }, (_, i) => addDays(t, i - 29))
  const daily = (d: string) => leadRows.filter(l => l.createdOn === d).length + visitRows.filter(v => v.visitDate === d).length
  const inq = days.map(d => [0, 1, 2, 3, 4].reduce((a, j) => a + daily(addDays(d, -j)), 0))
  const kindOf = (p: string) => (p === PROJECT.P1102 ? 'villa' : p === PROJECT.P1201 || p === PROJECT.P1202 ? 'mall' : 'tower') as 'villa' | 'mall' | 'tower'
  const listing = [
    ...towerRows.filter(tw => inProject(tw.project)).map(tw => {
      const us = unitRows.filter(u => u.tower === tw.tower && u.status !== ST.Blocked); const av = us.filter(u => u.status === ST.Available)
      const ls = leadRows.filter(l => l.projectInterest === tw.project && (tw.project === PROJECT.P1102 ? l.configuration.startsWith('Villa') : l.configuration === tw.configuration || (tw.tower === 'T-C' && l.configuration === ST.Penthouse)))
      const pj = projectRows.find(p => p.projectCode === tw.project)
      return { key: tw.tower, name: `${pj?.projectName.split(' — ')[0] ?? ''} · ${tw.tower}`, loc: pj?.projectName.split(' — ')[1] ?? pj?.city ?? '', type: tw.configuration, units: av.length, of: us.length, cost: av.length ? Math.min(...av.map(u => costSheet(u).total)) : 0, leads: ls, kind: kindOf(tw.project) }
    }),
    ...(inProject(PROJECT.P1201) ? [{ key: 'GAL', name: projectRows.find(p => p.projectCode === PROJECT.P1201)?.projectName ?? '', loc: S.dash.leased, type: ST.Retail, units: rentobjRows.filter(r => r.occupancy === ST.Vacant && r.building === 'GAL-MAIN').length, of: rentobjRows.filter(r => r.building === 'GAL-MAIN').length, cost: 0, leads: [], kind: 'mall' as const }] : []),
  ].filter(x => (x.name + x.type + x.loc).toLowerCase().includes(q.toLowerCase()))
  const deals = nQ
  const ini = (n: string) => n.split(' ').map(w => w[0]).join('').slice(0, 2)
  return (
    <div className="grid gap-4 [&>*]:min-w-0">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] [&>*]:min-w-0">
        <div className="grid min-w-0 content-start gap-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Kpi label={T.sales} value={crore(k.salesValue)} delta={pct(salesQ, salesP)} sub={T.vsQ} />
            <Kpi label={T.growth} value={crore(collQ)} delta={pct(collQ, collP)} sub={T.vsQ} />
            <Kpi label={T.closures} value={num(bks.length)} delta={pct(nQ, nP)} sub={T.vsQ} />
          </div>
          <section className="rounded-card bg-surface p-4 sm:p-5">
            <div className="mb-2 flex items-center"><h2 className="flex-1 text-[17px] font-normal">{T.views}</h2><span className="rounded-pill border border-line px-3 py-1 text-[11.5px]">{T.last30}</span></div>
            <AreaChart series={[{ name: 'inq', values: inq }]} labels={days.map(d => d.slice(8))} height={150} format={v => String(Math.round(v))} ticks={3} />
          </section>
        </div>
        <section className="rounded-card bg-sage p-4 sm:p-5">
          <div className="mb-3 flex items-center"><h2 className="flex-1 text-[17px] font-normal">{T.target}</h2><span className="rounded-pill border border-dark/20 px-3 py-1 text-[11.5px]">{T.monthly}</span></div>
          <div className="rounded-ctl border border-dark/10 p-3">
            <div className="mb-1 flex items-center text-[12.5px]"><span className="flex-1">{T.trend}</span><span className="text-[10.5px] text-ink/60">● {S.col.received} · ○ {S.docType.invoice}</span></div>
            <AreaChart dark series={[{ name: 'coll', values: coll }, { name: 'dem', values: dem, tone: 'light' }]} labels={months} height={310} format={v => v.toFixed(0)} highlight={{ index: hi, title: `₹${coll[hi].toFixed(1)} Cr`, sub: fill(T.targetSub, { t: dem[hi].toFixed(1) }) }} />
          </div>
          <Link to="/w/overview" className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium">{T.overview} <Icon name="chevron" className="h-3.5 w-3.5" /></Link>
        </section>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,0.5fr)_minmax(0,0.55fr)] [&>*]:min-w-0">
        <section className="rounded-card bg-surface p-4 sm:p-5 md:col-span-2 xl:col-span-1">
          <div className="mb-3 flex items-center gap-2"><h2 className="flex-1 text-[17px] font-normal">{T.listing}</h2><span className="flex w-[180px] items-center gap-1.5 rounded-pill border border-line px-2.5"><Icon name="search" className="h-3.5 w-3.5 text-subtle" /><Input value={q} onChange={e => setQ(e.target.value)} placeholder={T.search} className="!min-h-[28px] border-0 !p-0 text-xs focus:!ring-0" /></span></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-[13px]">
            <thead><tr className="text-left text-[12px] text-subtle">{[T.property, T.type, T.units, T.cost, T.leads, T.viewsCol, T.status].map(h => <th key={h} className="pb-2 font-normal">{h}</th>)}</tr></thead>
            <tbody>{listing.map(x => (
              <tr key={x.key} className="border-t border-line/70">
                <td className="py-2"><Link to={x.kind === 'mall' ? '/w/leasing' : '/w/inventory'} className="flex items-center gap-2.5"><img src={listingPhotos[x.key]?.src} alt={listingPhotos[x.key]?.alt ?? ''} className="h-10 w-10 flex-none rounded-[8px] object-cover" loading="lazy" /><span><span className="block">{x.name}</span><span className="block text-[11px] text-subtle">{x.loc}</span></span></Link></td>
                <td className="py-2 text-[12.5px]">{x.type}</td><td className="py-2 tabular-nums">{x.units}<span className="text-subtle">/{x.of}</span></td><td className="py-2 tabular-nums">{x.cost ? lakh(x.cost) : '—'}</td>
                <td className="py-2"><span className="flex -space-x-2">{x.leads.slice(0, 3).map(l => <span key={l.leadId} title={l.name} className="grid h-7 w-7 place-items-center rounded-full border-2 border-surface bg-sage text-[10px] font-semibold text-sage-ink">{ini(l.name)}</span>)}{x.leads.length > 3 && <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-surface bg-dark text-[10px] text-white">+{x.leads.length - 3}</span>}</span></td>
                <td className="py-2 tabular-nums">{x.leads.length}</td>
                <td className="py-2"><span className={`rounded-pill px-2 py-0.5 text-[11px] ${x.units ? 'bg-ok/10 text-ok' : 'bg-bad/10 text-bad'}`}>{x.units ? T.available : T.soldOut}</span></td>
              </tr>))}</tbody>
          </table></div>
        </section>
        <section className="flex flex-col rounded-card bg-surface p-4 sm:p-5">
          <h2 className="text-[17px] font-normal">{T.deal}</h2>
          <div className="mt-6 text-[11.5px] text-subtle">{T.thisMonth}</div>
          <div className="mt-1 inline-flex w-fit items-center gap-2 rounded-pill border border-line px-3 py-1 text-[20px] font-light">{num(deals)} <span className="text-xs">↗</span></div>
          <div className="flex-1" /><HalfDonut value={k.soldN} max={k.unitsN} className="mt-4 w-full" />
        </section>
        <Link to="/w/projects" className="relative flex min-h-[300px] flex-col overflow-hidden rounded-card bg-dark p-4 text-white sm:p-5">
          <img src={photos.tower.src} alt={photos.tower.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <span className="absolute inset-0 bg-gradient-to-b from-dark via-dark/70 to-dark/10" />
          <h2 className="relative text-[17px] font-normal">{T.perf}</h2>
          <div className="relative mt-2 grid grid-cols-2 gap-2 text-[11px] text-white/70"><span>{T.perfSales}<b className="block text-[22px] font-light text-white">{lakh(salesQ)}</b></span><span>{T.perfSold}<b className="block text-[22px] font-light text-white">{num(Math.round(k.sold * 10) / 10)}%</b></span></div>
        </Link>
      </div>
    </div>
  )
}
