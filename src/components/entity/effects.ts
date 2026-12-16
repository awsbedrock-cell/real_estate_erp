// Generic cross-entity effects declared by entity rules (logOnRefs, postAccounting).
import { ENTITIES } from '../../data'
import type { Row } from '../../data/types'
import { addDoc, audit, nextNo } from '../../store/session'
import { S } from '../../strings'
import { fill } from '../../lib/format'

export function logOnRefs(key: string, r: Row, id: string, what: string) {
  const d = ENTITIES[key]; if (!d.rules.some(x => x.check === 'logOnRefs')) return
  for (const f of d.meta.fields.filter(f => f.ref && r[f.name])) audit(fill(S.entity.referencedBy, { entity: d.meta.title }), String(r[f.name]), `${id} ${what}`)
}
export function postAccounting(key: string, id: string, status: string): string | null {
  const d = ENTITIES[key]; if (!d.rules.some(x => x.check === 'postAccounting')) return null
  if (!/^(Posted|Closed|Approved|Settled|Paid|Accepted)$/.test(status)) return null
  const doc = nextNo('19', 300000); addDoc('Accounting document', doc, id, `${d.meta.title} ${status}`, d.meta.module); return doc
}
