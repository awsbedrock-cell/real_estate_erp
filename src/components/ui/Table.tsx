import type { ReactNode } from 'react'

export interface Column<T> { key: string; label: ReactNode; numeric?: boolean; nowrap?: boolean; render: (row: T, i: number) => ReactNode; onSort?: () => void; sorted?: 'asc' | 'desc' }
export function Table<T>({ columns, rows, onRow, rowTone, selected, empty, maxHeight }: {
  columns: Column<T>[]; rows: T[]; onRow?: (r: T, i: number) => void; rowTone?: (r: T) => '' | 'warn' | 'bad'; selected?: (r: T) => boolean; empty?: ReactNode; maxHeight?: string
}) {
  const tone = { '': '', warn: 'bg-warn/[0.07]', bad: 'bg-bad/[0.06]' }
  return (
    <div className="overflow-x-auto" style={maxHeight ? { maxHeight } : undefined}>
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr>{columns.map(c => (
            <th key={c.key} onClick={c.onSort} className={`sticky top-0 z-[1] whitespace-nowrap border-b border-line bg-surface px-2 py-2 text-left text-[11.5px] font-semibold text-subtle ${c.numeric ? 'text-right' : ''} ${c.onSort ? 'cursor-pointer' : ''}`}>
              {c.label}{c.sorted === 'asc' ? ' ▲' : c.sorted === 'desc' ? ' ▼' : ''}
            </th>))}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} onClick={onRow ? () => onRow(r, i) : undefined}
              className={`${onRow ? 'cursor-pointer hover:bg-muted/60' : ''} ${rowTone ? tone[rowTone(r)] : ''} ${selected?.(r) ? 'outline outline-2 -outline-offset-2 outline-primary' : ''}`}>
              {columns.map(c => <td key={c.key} className={`border-b border-line px-2 py-1.5 align-top ${c.numeric ? 'whitespace-nowrap text-right tabular-nums' : ''} ${c.nowrap ? 'whitespace-nowrap' : ''}`}>{c.render(r, i)}</td>)}
            </tr>
          ))}
          {!rows.length && <tr><td colSpan={columns.length} className="px-2 py-3 text-subtle">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
