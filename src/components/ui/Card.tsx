import type { ReactNode } from 'react'

export function Card({ title, right, children, className = '' }: { title?: ReactNode; right?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 rounded-card border border-line bg-surface p-4 shadow-card ${className}`}>
      {(title || right) && <div className="mb-2 flex flex-wrap items-center gap-2"><h2 className="min-w-0 flex-1">{title}</h2>{right}</div>}
      {children}
    </section>
  )
}
export function PageHeader({ title, subtitle, actions }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-end gap-3 rounded-card border border-line bg-surface px-[18px] py-3.5 shadow-card">
      <div className="min-w-0 flex-1"><h1>{title}</h1>{subtitle && <div className="mt-0.5 text-[13px] text-subtle">{subtitle}</div>}</div>
      {actions && <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
export function Grid({ cols = 4, children, className = '' }: { cols?: 2 | 3 | 4 | 6; children: ReactNode; className?: string }) {
  const c = { 2: 'md:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'grid-cols-2 lg:grid-cols-4', 6: 'grid-cols-2 lg:grid-cols-6' }[cols]
  return <div className={`grid min-w-0 gap-3 [&>*]:min-w-0 ${c} ${className}`}>{children}</div>
}
export function Split({ children }: { children: ReactNode }) {
  return <div className="grid min-w-0 gap-3 [&>*]:min-w-0 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">{children}</div>
}
