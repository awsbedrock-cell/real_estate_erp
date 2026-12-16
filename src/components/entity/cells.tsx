import type { FieldMeta, Val } from '../../data/types'
import { dd, money, num } from '../../lib/format'
import { Badge } from '../ui'

export const isNumeric = (f: FieldMeta) => ['money', 'qty', 'num', 'pct'].includes(f.kind)
export function Cell({ f, v }: { f: FieldMeta; v: Val }) {
  if (v === '' || v == null) return null
  switch (f.kind) {
    case 'money': return <>{money(v)}</>
    case 'qty': case 'num': return <>{num(v)}</>
    case 'pct': return <>{String(v)}%</>
    case 'date': return <>{dd(v)}</>
    case 'st': return <Badge value={String(v)} />
    default: return <>{String(v)}</>
  }
}
