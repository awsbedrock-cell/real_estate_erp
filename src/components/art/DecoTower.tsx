// Original art-deco skyscraper illustration (setbacks, crown arches, needle spire) for hero cards.
const c = (v: string, a = 1) => `rgb(var(--${v}) / ${a})`
export function DecoTower({ className = '' }: { className?: string }) {
  const floors = Array.from({ length: 26 }, (_, i) => i)
  return (
    <svg viewBox="0 0 200 300" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="dt-glass" x1="0" x2="1"><stop offset="0" stopColor={c('steel-dark')} /><stop offset="0.45" stopColor={c('steel')} /><stop offset="1" stopColor={c('steel-dark')} /></linearGradient>
        <linearGradient id="dt-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c('window', 0.9)} /><stop offset="1" stopColor={c('window', 0)} /></linearGradient>
      </defs>
      <rect x="99" y="2" width="2" height="34" fill={c('steel')} />
      <path d="M92 60 L100 30 L108 60 Z" fill="url(#dt-glass)" />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${86 - i * 6} ${72 + i * 14} Q100 ${54 + i * 14} ${114 + i * 6} ${72 + i * 14} L${114 + i * 6} ${84 + i * 14} L${86 - i * 6} ${84 + i * 14} Z`} fill="url(#dt-glass)" stroke={c('steel-dark', 0.6)} strokeWidth="0.6" />)}
      {[[70, 128, 60, 40], [60, 168, 80, 50], [50, 218, 100, 82]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="url(#dt-glass)" stroke={c('steel-dark', 0.5)} strokeWidth="0.6" />)}
      {floors.map(i => { const y = 132 + i * 6.3; const w = y < 168 ? 60 : y < 218 ? 80 : 100; return <line key={i} x1={100 - w / 2 + 2} x2={100 + w / 2 - 2} y1={y} y2={y} stroke={c('steel-dark', 0.45)} strokeWidth="0.5" /> })}
      {[-36, -18, 0, 18, 36].map(d => <line key={d} x1={100 + d} x2={100 + d} y1={d === 0 ? 128 : Math.abs(d) < 30 ? 168 : 218} y2="300" stroke={c('steel-dark', 0.5)} strokeWidth="0.6" />)}
      <rect x="40" y="290" width="120" height="10" fill={c('steel-dark')} />
      <ellipse cx="100" cy="40" rx="18" ry="30" fill="url(#dt-glow)" opacity="0.5" />
    </svg>
  )
}
