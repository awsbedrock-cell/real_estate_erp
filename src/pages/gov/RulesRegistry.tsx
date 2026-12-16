import { useState } from 'react'
import { S } from '../../strings'
import { ENTITY_ORDER } from '../../data'
import { RULE_CLASSES, coverage } from '../../lib/rules'
import { businessRules } from '../../lib/governance'
import { fill, groupBy } from '../../lib/format'
import { Card, HBars, Select, Split } from '../../components/ui'
import { RuleTable } from '../../components/governance/ScreenRules'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'

export function RulesRegistry() {
  const T = S.rulesPage; const [m, setM] = useState(''); const [c, setC] = useState('')
  const all = businessRules(ENTITY_ORDER).filter(r => r.id.startsWith('R-'))
  const rows = all.filter(r => (!m || r.id.startsWith(`R-${m}-`) || (m === 'CRM' && r.id.startsWith('R-CR-'))) && (!c || r.cls === c))
  const mods = groupBy(all, r => r.id.split('-')[1])
  return (
    <>
      <WorkbenchHeader wb="rules" rules={false} />
      <Split>
        <Card title={fill(T.byClass, { n: ENTITY_ORDER.length })}><HBars max={ENTITY_ORDER.length} items={RULE_CLASSES.map(x => ({ label: x, value: ENTITY_ORDER.filter(k => coverage(k).byClass[x].length).length }))} /></Card>
        <Card title={T.byModule}><HBars items={Object.entries(mods).map(([k, v]) => ({ label: S.modules[k === 'CR' ? 'CRM' : k] ?? k, value: v.length }))} /></Card>
      </Split>
      <Card className="mt-3">
        <div className="mb-2 flex flex-wrap gap-2">
          <Select className="!w-auto" value={m} onChange={e => setM(e.target.value)} options={[{ value: '', label: S.coverage.allModules }, ...['FI', 'CO', 'MM', 'SD', 'PP', 'QM', 'PM', 'PS', 'CRM'].map(x => ({ value: x, label: x }))]} />
          <Select className="!w-auto" value={c} onChange={e => setC(e.target.value)} options={[{ value: '', label: T.allClasses }, ...RULE_CLASSES.map(x => ({ value: x, label: x }))]} />
          <span className="self-center text-xs text-subtle">{fill(T.count, { n: rows.length })}</span>
        </div>
        <RuleTable rows={rows} />
      </Card>
    </>
  )
}
