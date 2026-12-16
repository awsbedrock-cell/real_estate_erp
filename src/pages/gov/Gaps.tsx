import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { ENTITIES } from '../../data'
import { ricefwGaps } from '../../data/bpml'
import { l5ToScreen } from '../../data/traceability'
import { screenPath } from '../../config/navigation'
import { fill, groupBy } from '../../lib/format'
import { Card, Grid, HBars, PageHeader, Table } from '../../components/ui'

export function Gaps() {
  const T = S.gaps; const g = ricefwGaps
  const bars = (f: (x: typeof g[number]) => string) => Object.entries(groupBy(g, f)).map(([label, a]) => ({ label, value: a.length }))
  return (
    <>
      <PageHeader title={S.wb.gaps.title} subtitle={fill(T.title, { n: g.length, p: g.filter(x => !!l5ToScreen[x.code.split(',')[0].trim()]).length })} />
      <Grid cols={3}><Card title={T.byType}><HBars items={bars(x => x.type)} /></Card><Card title={T.byModule}><HBars items={bars(x => x.m)} /></Card><Card title={T.reuse}><HBars items={bars(x => x.lvl)} /></Card></Grid>
      <Card className="mt-3"><Table rows={g} columns={[
        { key: 'i', label: T.gap, nowrap: true, render: x => <b>{x.id}</b> }, { key: 't', label: T.type, render: x => x.type }, { key: 'n', label: T.titleCol, render: x => x.title }, { key: 'c', label: T.code, render: x => x.code },
        { key: 'w', label: T.what, render: x => <span className="text-xs">{x.what}</span> }, { key: 'p', label: T.phase, render: x => <span className="text-xs">{x.phase}</span> },
        { key: 's', label: T.shown, render: x => { const t = l5ToScreen[x.code.split(',')[0].trim()]; return t ? <Link className="font-medium text-primary" to={screenPath(t)}>{t.startsWith('h-') ? S.wb[t.slice(2)]?.title : ENTITIES[t]?.meta.title}</Link> : '—' } }]} /></Card>
    </>
  )
}
