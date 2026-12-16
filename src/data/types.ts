// Shared types for the entity mock layer.
import type { EntitySpec } from '../lib/validation'

export type Val = string | number | boolean | null | undefined | string[] | boolean[] | Record<string, string>
export type Row = Record<string, Val>

export interface FieldMeta {
  name: string
  label: string
  kind: string
  ref?: string
  audit?: boolean
  options?: string[]
  prefix?: string
}

export interface EntityMeta {
  key: string
  file: string
  type: string
  title: string
  module: string
  area: string
  idField: string
  master: boolean
  report: boolean
  transactional: boolean
  origins: string[]
  fields: FieldMeta[]
}

export interface Expr {
  op: 'add' | 'sub' | 'mul' | 'div' | 'max' | 'min' | 'daysSince'
  args: (string | number | Expr)[]
}

export interface RuleSpec {
  id: string
  cls: string
  kind: 'guard' | 'policy' | 'numbering' | 'unique' | 'spec' | 'flow' | 'compute' | 'effect' | 'flag' | 'access' | string
  title: string
  logic: string
  origin: string
  on?: string
  check?: string
  field?: string
  other?: string
  ref?: string
  target?: string
  expr?: Expr
  states?: string[]
  fields?: string[]
  prefix?: string
  start?: number
  value?: string | number
  params?: Record<string, number>
}

export interface EntityDef {
  meta: EntityMeta
  spec: EntitySpec
  rules: RuleSpec[]
  rows: Row[]
}
