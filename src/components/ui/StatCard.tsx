import type { ReactNode } from 'react'

const tones = { up: 'text-ok', dn: 'text-bad', '': 'text-ink' }
export function StatCard({ label, value, hint, tone = '' }: { label: ReactNode; value: ReactNode; hint?: ReactNode; tone?: 'up' | 'dn' | '' }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4 shadow-card">
      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-subtle">{label}</div>
      <div className={`mt-1 font-display text-[26px] font-semibold leading-tight sm:text-[30px] ${tones[tone]}`}>{value}</div>
      {hint && <div className="mt-0.5 text-xs text-subtle">{hint}</div>}
    </div>
  )
}
