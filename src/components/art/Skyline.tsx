// Original dusk skyline illustration inspired by classic American skyscrapers (art-deco spires,
// setback towers, water tanks, a suspension bridge). Colours come from tokens.css.
const c = (v: string, a = 1) => `rgb(var(--${v}) / ${a})`
// deterministic window pattern
const lit = (i: number, j: number) => ((i * 7 + j * 13) % 9) < 3

function Tower({ x, w, h, base, tone, spire = 0, setbacks = 0, windows = true }: { x: number; w: number; h: number; base: number; tone: string; spire?: number; setbacks?: number; windows?: boolean }) {
  const parts: React.ReactNode[] = []
  let cw = w, cx = x
  const top = base - h
  const step = setbacks ? h * 0.12 : 0
  parts.push(<rect key="b" x={cx} y={top + step * setbacks} width={cw} height={h - step * setbacks} fill={c(tone)} />)
  for (let s = 1; s <= setbacks; s++) { cw *= 0.72; cx = x + (w - cw) / 2; parts.push(<rect key={'s' + s} x={cx} y={top + step * (setbacks - s)} width={cw} height={step + 1} fill={c(tone)} />) }
  if (spire) { const mx = x + w / 2; parts.push(<path key="sp" d={`M${mx - cw / 2.4} ${top} L${mx} ${top - spire} L${mx + cw / 2.4} ${top} Z`} fill={c(tone)} />, <rect key="an" x={mx - 0.6} y={top - spire - spire * 0.5} width={1.2} height={spire * 0.5} fill={c(tone)} />) }
  if (windows) { const cols = Math.max(2, Math.floor(w / 7)); const rows = Math.floor((h - step * setbacks) / 9); for (let i = 0; i < cols; i++) for (let j = 1; j < rows; j++) if (lit(i + Math.round(x), j)) parts.push(<rect key={`w${i}-${j}`} x={x + 2 + i * (w - 4) / cols} y={top + step * setbacks + j * 9} width={2.2} height={3.4} fill={c('window', 0.85)} />) }
  return <g>{parts}</g>
}
export function Skyline() {
  const far = [[0, 40, 210], [42, 30, 160], [75, 46, 250], [125, 28, 190], [160, 52, 300], [218, 34, 200], [258, 60, 340], [325, 38, 230], [370, 44, 280], [420, 30, 180], [455, 58, 320], [520, 36, 240], [560, 48, 290], [615, 32, 200], [652, 54, 330], [712, 40, 260], [758, 34, 210], [798, 50, 300], [855, 36, 230], [896, 44, 270], [945, 30, 190], [980, 56, 310], [1042, 40, 250], [1088, 34, 200], [1128, 50, 290], [1184, 38, 240], [1228, 46, 280], [1280, 40, 220], [1325, 52, 300], [1383, 40, 230]]
  const mid = [[20, 70, 330, 0, 2], [100, 56, 260], [170, 80, 420, 60, 3], [265, 60, 300], [340, 90, 520, 120, 4], [445, 62, 340], [520, 74, 400, 40, 2], [610, 58, 290], [680, 86, 470, 80, 3], [780, 64, 360], [860, 72, 420, 50, 2], [945, 60, 310], [1020, 92, 560, 140, 4], [1125, 66, 350], [1200, 78, 430, 60, 3], [1290, 62, 330], [1360, 80, 400, 40, 2]]
  return (
    <svg className="pointer-events-none fixed inset-0 -z-10 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c('sky-top')} /><stop offset="0.55" stopColor={c('sky-mid')} /><stop offset="1" stopColor={c('sky-low')} /></linearGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c('sky-low', 0)} /><stop offset="1" stopColor={c('sky-low', 0.55)} /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#sky)" />
      <circle cx="1130" cy="640" r="70" fill={c('window', 0.35)} />
      {[[160, 140, 220], [620, 90, 300], [1000, 170, 260]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={26} fill={c('bldg-hi', 0.35)} />)}
      <g>{far.map(([x, w, h], i) => <Tower key={'f' + i} x={x} w={w} h={h} base={900} tone="bldg-far" windows={false} />)}</g>
      <rect y="560" width="1440" height="340" fill="url(#haze)" />
      {/* suspension bridge */}
      <g stroke={c('bldg-mid', 0.8)} strokeWidth="2" fill="none"><path d="M0 760 Q 180 690 360 760" /><path d="M360 760 Q 540 690 720 760" /><line x1="0" y1="770" x2="720" y2="770" strokeWidth="5" /></g>
      <g fill={c('bldg-mid', 0.9)}><rect x="352" y="660" width="16" height="120" /><rect x="712" y="660" width="16" height="120" /></g>
      <g>{mid.map(([x, w, h, sp = 0, sb = 0], i) => <Tower key={'m' + i} x={x} w={w} h={h} base={900} tone="bldg-mid" spire={sp} setbacks={sb} />)}</g>
      {/* near row with water tanks */}
      <g>{[[0, 120, 180], [130, 90, 140], [230, 140, 200], [380, 100, 150], [490, 160, 220], [660, 110, 160], [780, 150, 190], [940, 120, 150], [1070, 170, 230], [1250, 110, 170], [1365, 90, 140]].map(([x, w, h], i) => <g key={'n' + i}><Tower x={x} w={w} h={h} base={900} tone="bldg-near" /><g fill={c('bldg-near')}><rect x={x + w * 0.62} y={900 - h - 18} width={16} height={14} rx={3} /><path d={`M${x + w * 0.62 - 2} ${900 - h - 18} L${x + w * 0.62 + 8} ${900 - h - 26} L${x + w * 0.62 + 18} ${900 - h - 18}Z`} /></g></g>)}</g>
    </svg>
  )
}
