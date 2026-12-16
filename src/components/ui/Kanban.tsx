import type { ReactNode } from 'react'

export function Kanban({ columns }: { columns: { key: string; title: ReactNode; count: number; items: ReactNode[] }[] }) {
  return (
    <div className="grid auto-cols-[minmax(78vw,1fr)] grid-flow-col gap-2.5 overflow-x-auto sm:auto-cols-[minmax(230px,1fr)]">
      {columns.map(c => (
        <div key={c.key} className="rounded-[14px] bg-muted p-2">
          <div className="flex gap-1.5"><b>{c.title}</b><span className="text-xs text-subtle">{c.count}</span></div>
          {c.items.map((it, i) => <div key={i} className="mt-1.5 rounded-ctl border border-line bg-surface p-2 text-[12.5px]">{it}</div>)}
        </div>
      ))}
    </div>
  )
}
