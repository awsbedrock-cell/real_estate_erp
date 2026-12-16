// Entity store helpers: rows by entity, lookups and project filtering used by workbenches.
import { ENTITIES } from '../data'
import type { Row } from '../data/types'
import { session } from './session'
import { DEMO } from '../data/codes'

/** Key of an entity in the registry (data/index.ts). */
export type EntityKey = string

export const rowsOf = (key: string): Row[] => ENTITIES[key]?.rows ?? []
export const metaOf = (key: string) => ENTITIES[key].meta
export const idOf = (key: string, r: Row) => String(r[ENTITIES[key].meta.idField] ?? '')
export const findRow = (key: string, id: string) => rowsOf(key).find(r => idOf(key, r) === String(id))
/** Rows of the selected project (fields of kind 'plant' hold the project code). */
export const plantRows = (key: string): Row[] => {
  const rows = rowsOf(key); const f = ENTITIES[key].meta.fields.find(x => x.kind === 'plant')
  if (session.plant === DEMO.AllPlants || !f) return rows
  return rows.filter(r => !r[f.name] || r[f.name] === session.plant)
}
export const inProject = (p: unknown) => session.plant === DEMO.AllPlants || !p || p === session.plant
export const labelOf = (key: string, id: string) => {
  const r = findRow(key, id); if (!r) return id
  const nf = ENTITIES[key].meta.fields.find(f => /name|description|title/i.test(f.name) && f.name !== ENTITIES[key].meta.idField)
  return nf && r[nf.name] ? `${id} · ${r[nf.name]}` : id
}
