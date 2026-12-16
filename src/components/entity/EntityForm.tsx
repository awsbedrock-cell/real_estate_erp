import { useState } from 'react'
import { ENTITIES } from '../../data'
import type { Row } from '../../data/types'
import { S } from '../../strings'
import { fill, today } from '../../lib/format'
import { applyComputes, nextNumber, validateSave } from '../../lib/rules'
import { audit, commit, session, toast } from '../../store/session'
import { logOnRefs } from './effects'
import { Button, Field, FormGrid, Input, Modal, Notice, ReadOnly, Select } from '../ui'
import { isNumeric } from './cells'

export function EntityForm({ entityKey, index, copy, onClose, onSaved }: { entityKey: string; index: number | null; copy?: boolean; onClose: () => void; onSaved: (i: number) => void }) {
  const d = ENTITIES[entityKey]; const F = d.meta.fields.filter(f => !f.audit); const isNew = index == null || !!copy
  const [rec, setRec] = useState<Row>(() => {
    const r: Row = index == null ? {} : { ...d.rows[index] }
    if (isNew) {
      const id = nextNumber(entityKey); if (id) r[d.meta.idField] = id
      const st = F.find(f => f.kind === 'st'); if (st?.options) r[st.name] = st.options.find(x => /Draft|Open|Pending|Created|Planned/.test(x)) ?? st.options[0]
    }
    return r
  })
  const [errs, setErrs] = useState<Record<string, string>>({})
  const numbered = d.rules.some(r => r.kind === 'numbering')
  const set = (k: string, v: string, numeric: boolean) => setRec(r => ({ ...r, [k]: numeric && v !== '' ? Number(v) : v }))
  const save = () => {
    const r = { ...rec }; applyComputes(entityKey, r)
    const e = validateSave(entityKey, r, isNew, index ?? undefined); setErrs(e)
    if (Object.keys(e).length) return
    r.createdBy = isNew ? session.role : r.createdBy; r.createdOn = isNew ? today() : r.createdOn; r.changedOn = today()
    let i = index ?? 0
    if (isNew) { d.rows.unshift(r); i = 0 } else d.rows[i] = r
    const id = String(r[d.meta.idField]); audit(isNew ? S.entity.created : S.entity.changed, id, d.meta.title); logOnRefs(entityKey, r, id, isNew ? S.entity.created : S.entity.changed)
    commit(); toast(fill(S.entity.saved, { title: d.meta.title, id })); onSaved(i)
  }
  return (
    <Modal open wide onClose={onClose} title={fill(isNew ? S.entity.newTitle : S.entity.changeTitle, { title: d.meta.title })}
      actions={<><Button onClick={onClose}>{S.entity.cancel}</Button><Button variant="primary" onClick={save}>{S.entity.save}</Button></>}>
      <p className="mb-3 text-xs text-subtle">{fill(S.entity.formHint, { n: d.rules.length })}</p>
      <FormGrid>
        {F.map((f, j) => {
          const v = rec[f.name]; const sv = v == null ? '' : String(v); const label = <>{f.label}{d.spec[f.name]?.required ? S.entity.required : ''}</>
          if (j === 0 && numbered && isNew) return <Field key={f.name} label={label}><ReadOnly>{sv}</ReadOnly></Field>
          let ctl: React.ReactNode
          if (f.ref && ENTITIES[f.ref]) { const rd = ENTITIES[f.ref]; const list = `dl-${f.ref}`; ctl = <><Input list={list} value={sv} onChange={e => set(f.name, e.target.value, false)} /><datalist id={list}>{rd.rows.slice(0, 300).map(x => <option key={String(x[rd.meta.idField])} value={String(x[rd.meta.idField])} />)}</datalist></> }
          else if (f.options) ctl = <Select value={sv} onChange={e => set(f.name, e.target.value, false)} options={['', ...f.options]} />
          else if (f.kind === 'date') ctl = <Input type="date" value={sv} onChange={e => set(f.name, e.target.value, false)} />
          else ctl = <Input type={isNumeric(f) ? 'number' : 'text'} step="any" value={sv} onChange={e => set(f.name, e.target.value, isNumeric(f))} />
          return <Field key={f.name} label={label} error={errs[f.name]}>{ctl}</Field>
        })}
      </FormGrid>
      {Object.keys(errs).length > 0 && <Notice tone="bad"><b>{fill(S.entity.errors, { n: Object.keys(errs).length })}</b>{Object.entries(errs).filter(([k]) => !F.some(f => f.name === k)).map(([k, v]) => <div key={k}>{v}</div>)}</Notice>}
    </Modal>
  )
}
