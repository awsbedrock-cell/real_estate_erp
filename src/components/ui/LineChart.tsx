// Small SVG line chart. Colours are CSS variables from tokens.css.
export interface Series { name: string; values: number[]; color?: string }
const COLORS = ['rgb(var(--ink))', 'rgb(var(--bad))', 'rgb(var(--info))', 'rgb(var(--ok))']
export function LineChart({ series, labels, height = 170, format = (v: number) => String(Math.round(v)), target, targetLabel }: { series: Series[]; labels: string[]; height?: number; format?: (v: number) => string; target?: number; targetLabel?: string }) {
  const W = 640, P = 40
  const all = series.flatMap(s => s.values).concat(target ?? [])
  const mx = Math.max(...all) * 1.05, mn = Math.min(...all) * 0.98
  const X = (i: number) => P + (i * (W - P - 8)) / Math.max(1, labels.length - 1)
  const Y = (v: number) => height - 20 - ((v - mn) / (mx - mn || 1)) * (height - 34)
  const step = Math.ceil(labels.length / 8)
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${height}`} className="w-full" role="img">
        {[0, 0.5, 1].map(f => { const v = mn + (mx - mn) * f; return <g key={f}><line x1={P} x2={W} y1={Y(v)} y2={Y(v)} stroke="rgb(var(--line))" /><text x={P - 4} y={Y(v) + 4} textAnchor="end" className="fill-subtle text-[11px]">{format(v)}</text></g> })}
        {target != null && <g><line x1={P} x2={W} y1={Y(target)} y2={Y(target)} stroke="rgb(var(--ok))" strokeDasharray="4 4" /><text x={W - 4} y={Y(target) - 4} textAnchor="end" className="fill-subtle text-[11px]">{targetLabel}</text></g>}
        {series.map((s, j) => <g key={s.name}><polyline fill="none" stroke={s.color ?? COLORS[j % 4]} strokeWidth={2} points={s.values.map((v, i) => `${X(i)},${Y(v)}`).join(' ')} />{s.values.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={2.5} fill={s.color ?? COLORS[j % 4]} />)}</g>)}
        {labels.map((l, i) => i % step === 0 ? <text key={i} x={X(i)} y={height - 4} textAnchor="middle" className="fill-subtle text-[11px]">{l}</text> : null)}
      </svg>
      {series.length > 1 && <div className="flex flex-wrap gap-3 text-xs">{series.map((s, j) => <span key={s.name} className="inline-flex items-center gap-1"><i className="inline-block h-2 w-2 rounded-full" style={{ background: s.color ?? COLORS[j % 4] }} />{s.name}</span>)}</div>}
    </div>
  )
}
