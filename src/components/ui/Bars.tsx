import type { Tone } from './Badge'

const fill: Record<Tone | 'default', string> = { default: 'bg-primary', ok: 'bg-ok', warn: 'bg-warn', bad: 'bg-bad', info: 'bg-info', mute: 'bg-subtle' }
export function Progress({ value, max = 100, tone = 'default' }: { value: number; max?: number; tone?: Tone | 'default' }) {
  return <div className="h-2 overflow-hidden rounded-md bg-muted"><i className={`block h-full rounded-md ${fill[tone]}`} style={{ width: `${Math.max(0, Math.min(100, (value / (max || 1)) * 100))}%` }} /></div>
}
export function HBars({ items, format = String, max }: { items: { label: string; value: number; tone?: Tone }[]; format?: (v: number) => string; max?: number }) {
  const m = max ?? Math.max(1, ...items.map(i => i.value))
  return <div>{items.map(i => (
    <div key={i.label} className="my-1.5"><div className="flex justify-between gap-2 text-[12.5px]"><span>{i.label}</span><b>{format(i.value)}</b></div><Progress value={i.value} max={m} tone={i.tone ?? 'default'} /></div>
  ))}</div>
}
export function Steps({ steps, current }: { steps: { label: string; done: boolean }[]; current: number }) {
  return (
    <div className="my-2 flex overflow-x-auto">
      {steps.map((s, i) => (
        <div key={s.label} className={`min-w-[96px] flex-1 border-t-[3px] px-2.5 py-2 text-xs ${s.done ? 'border-ok text-ink' : i === current ? 'border-primary font-semibold text-ink' : 'border-muted text-subtle'}`}>{i + 1}. {s.label}</div>
      ))}
    </div>
  )
}
