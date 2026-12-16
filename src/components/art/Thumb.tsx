// Small original building thumbnails for listings: tower, villa, mall, highway, residency.
const c = (v: string, a = 1) => `rgb(var(--${v}) / ${a})`
export function Thumb({ kind, className = 'h-10 w-10' }: { kind: 'tower' | 'villa' | 'mall' | 'road' | 'residency' | 'hotel'; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`${className} flex-none rounded-[8px]`} aria-hidden="true">
      <defs><linearGradient id={`th-${kind}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c('sky-mid')} /><stop offset="1" stopColor={c('sky-low')} /></linearGradient></defs>
      <rect width="40" height="40" fill={`url(#th-${kind})`} />
      {kind === 'tower' && <g fill={c('bldg-near')}><rect x="14" y="8" width="12" height="32" /><rect x="19.4" y="2" width="1.2" height="6" /><rect x="6" y="20" width="7" height="20" fill={c('bldg-mid')} /><rect x="27" y="16" width="8" height="24" fill={c('bldg-mid')} />{[12, 17, 22, 27, 32].map(y => <rect key={y} x="16" y={y} width="8" height="1.6" fill={c('window', 0.8)} />)}</g>}
      {kind === 'villa' && <g><rect y="30" width="40" height="10" fill={c('ok', 0.55)} /><path d="M8 20 L20 11 L32 20 Z" fill={c('bldg-near')} /><rect x="10" y="20" width="20" height="12" fill={c('steel')} /><rect x="17" y="24" width="6" height="8" fill={c('bldg-mid')} /><rect x="11.5" y="22" width="4" height="4" fill={c('window')} /><rect x="24.5" y="22" width="4" height="4" fill={c('window')} /></g>}
      {kind === 'mall' && <g><rect x="4" y="18" width="32" height="22" fill={c('bldg-near')} /><rect x="4" y="15" width="32" height="4" fill={c('steel-dark')} /><rect x="8" y="24" width="24" height="9" fill={c('window', 0.85)} />{[12, 18, 24, 30].map(x => <rect key={x} x={x} y="24" width="0.8" height="9" fill={c('bldg-near')} />)}</g>}
      {kind === 'road' && <g><path d="M0 40 L16 22 L24 22 L40 40 Z" fill={c('bldg-near')} /><path d="M19.4 25 L20.6 25 L21.4 30 L18.6 30 Z M18.2 33 L21.8 33 L22.6 39 L17.4 39 Z" fill={c('window')} /><rect y="20" width="40" height="2" fill={c('bldg-mid')} /></g>}
      {kind === 'residency' && <g fill={c('bldg-mid')}><rect x="4" y="14" width="14" height="26" /><rect x="22" y="10" width="14" height="30" fill={c('bldg-near')} />{[16, 21, 26, 31].map(y => <g key={y}><rect x="6.5" y={y} width="3" height="2.4" fill={c('window', 0.8)} /><rect x="12.5" y={y} width="3" height="2.4" fill={c('window', 0.8)} /><rect x="25" y={y - 3} width="3" height="2.4" fill={c('window', 0.8)} /><rect x="30" y={y - 3} width="3" height="2.4" fill={c('window', 0.8)} /></g>)}</g>}
      {kind === 'hotel' && <g><rect x="11" y="6" width="18" height="34" fill={c('bldg-near')} /><path d="M11 6 Q20 0 29 6 Z" fill={c('steel-dark')} />{[10, 15, 20, 25, 30].map(y => <rect key={y} x="13" y={y} width="14" height="2" fill={c('window', 0.75)} />)}</g>}
    </svg>
  )
}
