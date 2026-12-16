// Smooth line chart with a hatched fill and an optional highlight label (reference style). Colours from tokens.css.
export interface AreaSeries { name: string; values: number[]; tone?: 'ink' | 'light' }
const path = (pts: [number, number][]) => pts.reduce((d, p, i, a) => {
  if (!i) return `M${p[0]},${p[1]}`
  const [x0, y0] = a[i - 1]; const cx = (x0 + p[0]) / 2
  return `${d} C${cx},${y0} ${cx},${p[1]} ${p[0]},${p[1]}`
}, '')
export function AreaChart({ series, labels, height = 160, format = String, highlight, ticks = 4, dark = false }: { series: AreaSeries[]; labels: string[]; height?: number; format?: (v: number) => string; highlight?: { index: number; title: string; sub?: string }; ticks?: number; dark?: boolean }) {
  const W = 640, L = 36, B = 22, T = 10
  const all = series.flatMap(s => s.values); const mx = Math.max(1, ...all) * 1.1, mn = 0
  const n = Math.max(...series.map(s => s.values.length))
  const X = (i: number) => L + (i * (W - L - 6)) / Math.max(1, n - 1)
  const Y = (v: number) => T + (1 - (v - mn) / (mx - mn || 1)) * (height - T - B)
  const ink = dark ? 'rgb(var(--ink))' : 'rgb(var(--subtle))'
  const main = series[0]; const pts = main.values.map((v, i) => [X(i), Y(v)] as [number, number])
  const step = Math.ceil(labels.length / 7)
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="w-full" role="img">
      <defs><clipPath id={`ac-${main.name.replace(/\W/g, '')}`}><path d={`${path(pts)} L${X(n - 1)},${height - B} L${X(0)},${height - B} Z`} /></clipPath></defs>
      {Array.from({ length: ticks + 1 }, (_, i) => { const v = mn + ((mx - mn) * i) / ticks; return <g key={i}><line x1={L} x2={W} y1={Y(v)} y2={Y(v)} stroke="rgb(var(--ink) / 0.08)" /><text x={L - 6} y={Y(v) + 3.5} textAnchor="end" fontSize="10" fill={ink}>{format(v)}</text></g> })}
      <g clipPath={`url(#ac-${main.name.replace(/\W/g, '')})`}>{Array.from({ length: 140 }, (_, i) => { const x = L + (i * (W - L)) / 140; return <line key={i} x1={x} x2={x} y1={T} y2={height - B} stroke="rgb(var(--ink) / 0.16)" strokeWidth="0.7" /> })}</g>
      {series.map((s, j) => { const p = s.values.map((v, i) => [X(i), Y(v)] as [number, number]); return <path key={s.name} d={path(p)} fill="none" stroke={j === 0 || s.tone === 'ink' ? 'rgb(var(--ink) / 0.75)' : 'rgb(var(--surface))'} strokeWidth={j === 0 ? 1.6 : 2} /> })}
      {highlight && pts[highlight.index] && <g>
        <line x1={pts[highlight.index][0]} x2={pts[highlight.index][0]} y1={pts[highlight.index][1]} y2={height - B} stroke="rgb(var(--ink) / 0.5)" strokeDasharray="3 3" />
        <circle cx={pts[highlight.index][0]} cy={pts[highlight.index][1]} r="3.5" fill="rgb(var(--dark))" />
        <g transform={`translate(${Math.min(W - 110, Math.max(L, pts[highlight.index][0] - 52))},${Math.max(2, pts[highlight.index][1] - 44)})`}><rect width="104" height="34" rx="4" fill="rgb(var(--dark))" /><text x="8" y="15" fontSize="11.5" fill="rgb(var(--surface))">{highlight.title}</text>{highlight.sub && <text x="8" y="27" fontSize="8.5" fill="rgb(var(--surface) / 0.7)">{highlight.sub}</text>}</g>
      </g>}
      {labels.map((l, i) => (i % step === 0 || i === labels.length - 1 ? <text key={i} x={X(i)} y={height - 5} textAnchor="middle" fontSize="10" fill={ink}>{l}</text> : null))}
    </svg>
  )
}
export function HalfDonut({ value, max, className = '' }: { value: number; max: number; className?: string }) {
  const f = Math.max(0, Math.min(1, value / (max || 1))); const r = 70, cx = 90, cy = 86
  const arc = (a0: number, a1: number) => { const p = (a: number) => [cx + r * Math.cos(Math.PI * (1 + a)), cy + r * Math.sin(Math.PI * (1 + a))]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}` }
  return (
    <svg viewBox="0 0 180 96" className={className} aria-hidden="true">
      <defs><pattern id="hd-hatch" width="3" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><line x1="0" y1="0" x2="0" y2="6" stroke="rgb(var(--ink) / 0.28)" strokeWidth="0.8" /></pattern></defs>
      <path d={arc(0, 1)} stroke="url(#hd-hatch)" strokeWidth="30" fill="none" />
      <path d={arc(0, f)} stroke="rgb(var(--sage))" strokeWidth="30" fill="none" />
    </svg>
  )
}
