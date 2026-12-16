import { S } from '../../strings'
import { businessKpis } from '../../data/bpml'
import { liveKpis } from '../../lib/kpis'
import { groupBy, lakh, rnd } from '../../lib/format'
import { Badge, Card, LineChart } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'

export function Kpi() {
  const k = liveKpis()
  const pc = (v: number) => `${Math.round(v)}%`
  const live: Record<string, string> = { visitConv: pc(k.visitConv), sla: pc(k.sla), sold: pc(k.sold), salesValue: lakh(k.salesValue), collEff: pc(k.collEff), overdue: lakh(k.overdue), interest: lakh(k.interest), cancel: pc(k.cancel), possOnTime: pc(k.possOnTime), escrow: pc(k.escrow), tdsMatched: pc(k.tdsMatched), msme: pc(k.msme), revenue: lakh(k.revenue), budget: pc(k.budget), slip: pc(k.slip), clFirst: pc(k.clFirst), lotSla: pc(k.lotSla), occupancy: pc(k.occupancy), rentColl: pc(k.rentColl), turnoverShare: pc(k.turnoverShare), fmOnTime: pc(k.fmOnTime), eqAvail: pc(k.eqAvail) }
  const g = groupBy(businessKpis, x => x.m)
  return (
    <>
      <WorkbenchHeader wb="kpi" />
      {Object.entries(g).map(([m, list]) => (
        <div key={m}><h2 className="mb-2 mt-4">{S.modules[m]}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{list.map(x => {
            const base = parseFloat(String(x.ex).replace(/[^0-9.]/g, '')) || 1; const tr = S.kpi.months.map(() => +(base * (0.9 + rnd() * 0.2)).toFixed(1)); tr[5] = base
            return <Card key={x.k} title={<span className="text-[12.5px] font-medium text-subtle">{x.k}</span>} right={<Badge value={live[x.id] ? S.kpi.live : S.kpi.sample} tone={live[x.id] ? 'ok' : 'mute'} />}>
              <div className="text-[25px] font-bold">{live[x.id] ?? x.ex}</div><LineChart height={60} series={[{ name: x.k, values: tr }]} labels={[...S.kpi.months]} format={() => ''} />
              <div className="text-xs text-subtle">{x.f}</div><div className="text-xs">{x.freq} · {x.own} · <span className="text-subtle">{x.src}</span></div></Card>
          })}</div></div>))}
    </>
  )
}
