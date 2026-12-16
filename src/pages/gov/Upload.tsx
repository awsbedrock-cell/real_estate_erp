import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { S } from '../../strings'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import type { Row } from '../../data/types'
import { uploadRows } from '../../data/upload'
import { nextNumber, validateSave } from '../../lib/rules'
import { fill, today } from '../../lib/format'
import { audit, commit, session, toast } from '../../store/session'
import { Button, Card, Field, Notice, Select } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { isNumeric } from '../../components/entity/cells'
import { DEMO, ST } from '../../data/codes'

const parse = (s: string) => s.trim().split('\n').map(l => { const o: string[] = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = '' } else c += ch } o.push(c); return o })
export function Upload() {
  const T = S.upload; const [params] = useSearchParams()
  const [key, setKey] = useState(params.get('entity') ?? 'unit'); const [csv, setCsv] = useState('')
  const [res, setRes] = useState<{ ok: Row[]; errs: [number, Record<string, string>][]; missing: string[]; total: number } | null>(null)
  const d = ENTITIES[key]; const F = d.meta.fields.filter(f => !f.audit)
  const sample = () => setCsv([F.map(f => f.label).join(','), ...d.rows.slice(0, 2).map(r => F.map((f, j) => { const x = j === 0 ? `${r[f.name]}-NEW` : String(r[f.name] ?? ''); return x.includes(',') ? `"${x}"` : x }).join(',')), F.map((f, j) => (j === 0 ? '' : f.kind === 'gstin' ? DEMO.BadGstin : f.ref ? T.badRef : isNumeric(f) ? '-5' : '')).join(',')].join('\n'))
  const test = () => {
    const rows = parse(csv); if (rows.length < 2) { toast(T.needRows, 'bad'); return }
    const hd = rows[0].map(h => h.trim().replace(/\*$/, '')); const missing = F.filter(f => d.spec[f.name]?.required && !hd.includes(f.label)).map(f => f.label)
    const ok: Row[] = []; const errs: [number, Record<string, string>][] = []
    rows.slice(1).forEach((r, i) => { const n: Row = {}; F.forEach(f => { const j = hd.indexOf(f.label); if (j >= 0) n[f.name] = isNumeric(f) && r[j] !== '' ? Number(r[j]) : r[j] }); const e = validateSave(key, n, true); if (Object.keys(e).length) errs.push([i + 2, e]); else ok.push(n) })
    setRes({ ok, errs, missing, total: rows.length - 1 })
  }
  const post = () => {
    if (!res) return; res.ok.forEach(n => { n.createdBy = session.role; n.createdOn = today(); n.changedOn = today(); d.rows.unshift(n) })
    uploadRows.unshift({ upload: nextNumber('upload'), object: d.meta.title, rows: res.ok.length, passed: res.ok.length, errors: 0, runBy: session.role, runOn: today(), mode: ST.Live, status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() })
    audit(T.post, d.meta.title, String(res.ok.length)); commit(); toast(fill(T.posted, { n: res.ok.length, title: d.meta.title })); setRes(null)
  }
  return (
    <>
      <WorkbenchHeader wb="upload" />
      <Card>
        <div className="flex flex-wrap items-end gap-2"><Field label={T.object}><Select value={key} onChange={e => { setKey(e.target.value); setRes(null) }} options={ENTITY_ORDER.map(k => ({ value: k, label: ENTITIES[k].meta.title }))} /></Field><Button onClick={sample}>{T.sample}</Button></div>
        <textarea rows={8} className="mt-2 w-full font-mono text-xs" placeholder={T.paste} value={csv} onChange={e => setCsv(e.target.value)} />
        <div className="mt-2 flex gap-2"><Button onClick={test}>{T.test}</Button><Button variant="primary" disabled={!res?.ok.length} onClick={post}>{T.post}</Button></div>
        {res && <>
          {res.missing.length > 0 && <Notice tone="bad">{fill(T.missing, { list: res.missing.join(', ') })}</Notice>}
          <Notice tone={res.errs.length ? 'warn' : 'ok'}>{fill(T.result, { n: res.total, ok: res.ok.length, bad: res.errs.length })}</Notice>
          {res.errs.map(([n, e]) => <div key={n} className="text-xs">{fill(T.row, { n })} {Object.entries(e).map(([k, v]) => <span key={k}><b>{k}</b> {v} · </span>)}</div>)}
        </>}
      </Card>
    </>
  )
}
