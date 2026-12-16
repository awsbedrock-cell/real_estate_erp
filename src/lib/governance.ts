// Collects BPML activities, business rules and validation rules for a screen or a module section.
import { ENTITIES, ENTITY_ORDER } from '../data'
import type { RuleSpec } from '../data/types'
import { bpmlActivities, type BpmlActivity } from '../data/bpml'
import { l5ToScreen, workbenchOfEntity } from '../data/traceability'
import { govText as G } from '../strings/pages/gov'
import { fill } from './format'

export interface ValidationLine { entity: string; field: string; check: string }
export interface RuleLine extends RuleSpec { entity: string }
export const code5 = (a: BpmlActivity) => a.l5.split(' - ')[0]
const BUSINESS = new Set(['guard', 'policy', 'compute', 'formula', 'flow', 'effect', 'flag', 'numbering'])

export function validationLines(keys: string[]): ValidationLine[] {
  const out: ValidationLine[] = []
  for (const k of keys) {
    const d = ENTITIES[k]; if (!d) continue
    for (const [field, s] of Object.entries(d.spec)) {
      const parts: string[] = []
      if (s.required) parts.push(G.required)
      if (s.type === 'number') parts.push(G.number); else if (s.type === 'money') parts.push(G.money); else if (s.type === 'date') parts.push(G.date); else if (s.type) parts.push(fill(G.format, { type: s.type.toUpperCase() }))
      if (s.min != null) parts.push(fill(G.min, { n: s.min })); if (s.max != null) parts.push(fill(G.max, { n: s.max }))
      if (s.enum) parts.push(fill(G.oneOf, { list: s.enum.slice(0, 6).join(', ') + (s.enum.length > 6 ? '…' : '') }))
      if (parts.length) out.push({ entity: d.meta.title, field: s.label ?? field, check: parts.join(' · ') })
    }
    for (const r of d.rules.filter(x => x.cls === 'field validation' && x.kind === 'guard')) out.push({ entity: d.meta.title, field: r.id, check: r.title })
  }
  return out
}
export function businessRules(keys: string[], codes: string[] = []): RuleLine[] {
  const seen = new Set<string>(); const out: RuleLine[] = []
  const push = (r: RuleSpec, e: string) => { if (seen.has(r.id)) return; seen.add(r.id); out.push({ ...r, entity: e }) }
  for (const k of keys) { const d = ENTITIES[k]; if (d) d.rules.filter(r => BUSINESS.has(r.kind) && r.cls !== 'field validation').forEach(r => push(r, d.meta.title)) }
  if (codes.length) for (const k of ENTITY_ORDER) ENTITIES[k].rules.filter(r => r.id.startsWith('R-') && codes.includes(r.origin)).forEach(r => push(r, ENTITIES[k].meta.title))
  return out.sort((a, b) => Number(!a.id.startsWith('R-')) - Number(!b.id.startsWith('R-')))
}
/** Everything for one screen: entity key or workbench key. */
export function screenGovernance(opts: { entity?: string; workbench?: string }) {
  const target = opts.entity ?? 'h-' + opts.workbench
  const keys = opts.entity ? [opts.entity] : ENTITY_ORDER.filter(k => workbenchOfEntity[k] === opts.workbench)
  const acts = bpmlActivities.filter(a => { const t = l5ToScreen[code5(a)]; return t === target || (opts.workbench && keys.includes(t)) })
  return { acts, rules: businessRules(keys, acts.map(code5)), validations: validationLines(keys) }
}
/** Module rule book, grouped by BPML L2 section. */
export function moduleBook(module: string) {
  const acts = bpmlActivities.filter(a => a.m === (module === 'CRM' ? 'CRM' : module))
  const sections = [...new Set([...acts.map(a => a.l2), ...ENTITY_ORDER.filter(k => ENTITIES[k].meta.module === module).map(k => ENTITIES[k].meta.area)])].sort()
  return sections.map(l2 => {
    const sa = acts.filter(a => a.l2 === l2)
    const keys = ENTITY_ORDER.filter(k => ENTITIES[k].meta.module === module && ENTITIES[k].meta.area === l2)
    return { l2, acts: sa, entities: keys, rules: businessRules(keys, sa.map(code5)), validations: validationLines(keys) }
  })
}

const md = (h: string[], rows: string[][]) => [`| ${h.join(' | ')} |`, `|${h.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.map(c => String(c).replace(/\|/g, '/').replace(/\n/g, ' ')).join(' | ')} |`)].join('\n')
/** Markdown export for BA documentation. */
export function governanceMarkdown(title: string, g: { acts: BpmlActivity[]; rules: RuleLine[]; validations: ValidationLine[] }) {
  return [`## ${title}`, `### ${G.panel.bpml} (${g.acts.length})`, md([G.panel.activity, G.panel.what, G.panel.who, G.panel.fit], g.acts.map(a => [a.l5, a.what, a.who, a.fit])),
    `### ${G.panel.business} (${g.rules.length})`, md([G.panel.rule, G.panel.cls, G.panel.logic, G.panel.entity, G.panel.origin], g.rules.map(r => [r.id, r.cls, `${r.title} – ${r.logic}`, r.entity, r.origin])),
    `### ${G.panel.validation} (${g.validations.length})`, md([G.panel.entity, G.panel.field, G.panel.check], g.validations.map(v => [v.entity, v.field, v.check]))].join('\n\n')
}
export function moduleMarkdown(module: string, name: string) {
  return [`# ${name}`, ...moduleBook(module).map(s => governanceMarkdown(s.l2, s))].join('\n\n')
}
