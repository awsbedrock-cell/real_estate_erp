import { useState } from 'react'
import { S } from '../../strings'
import { checklistRows, type Checklist } from '../../data/checklist'
import { rfiRows } from '../../data/rfi'
import { dprRows } from '../../data/dpr'
import { activityRows } from '../../data/activity'
import { milestoneRows } from '../../data/milestone'
import { towerRows } from '../../data/tower'
import { lotRows, type InspectionLot } from '../../data/lot'
import { grnRows } from '../../data/grn'
import { matRows } from '../../data/mat'
import { addDoc, audit, commit, session, toast, useStore } from '../../store/session'
import { runGuards, type CheckResult } from '../../lib/rules'
import { dd, fill, today } from '../../lib/format'
import { Badge, Button, Card, Field, Input, Modal, RuleBox, Select, Table, Tabs } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

type K = 'activity' | 'material' | 'rfi'
const STAGE_NAMES: string[] = [ST.Foundation, ST.N5thSlab, ST.N10thSlab, ST.N15thSlab, ST.N20thSlab, ST.TopSlab, ST.Finishing]
export function Quality() {
  useStore()
  const T = S.qual
  const [tab, setTab] = useState<K>('activity')
  const [open, setOpen] = useState<Checklist | null>(null)
  const [pts, setPts] = useState<string[]>([])
  const [photo, setPhoto] = useState<boolean[]>([])
  const [res, setRes] = useState<CheckResult[]>([])
  const [ud, setUd] = useState<Record<string, { d: string; r: string }>>({})
  const start = (c: Checklist) => { const n = T.pointsList.length; setPts(c.answers?.length ? c.answers : Array.from({ length: n }, (_, i) => (c.status === ST.Draft ? (i < c.ok ? ST.OK : '') : ST.OK))); setPhoto(Array.from({ length: n }, (_, i) => i < c.photos)); setRes([]); setOpen(c) }
  const submit = () => {
    if (!open) return; const nOpen = pts.filter(p => !p).length; const notOkNoPhoto = pts.filter((p, i) => p === ST.NotOK && !photo[i]).length
    const r = runGuards('checklist', 'submit', open, { open: nOpen, notOkNoPhoto }); setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    open.answers = pts; open.ok = pts.filter(p => p === ST.OK).length; open.notOk = pts.filter(p => p === ST.NotOK).length; open.na = pts.filter(p => p === ST.NA).length; open.photos = photo.filter(Boolean).length; open.status = ST.Submitted; open.qcHeadDecision = ST.Pending; open.createdBy = session.role
    addDoc(S.docType.checklist, open.checklist, open.activity, ST.Submitted, 'QM'); commit(); toast(fill(T.submitted, { c: open.checklist }))
  }
  const decide = (c: Checklist, ok: boolean) => {
    const r = runGuards('checklist', 'approve', c); setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    if (!ok) { c.status = ST.Rejected; c.qcHeadDecision = ST.Rejected; c.revision += 1; audit(T.reject, c.checklist); commit(); toast(fill(T.rejected, { c: c.checklist, r: c.revision }), 'warn'); setOpen(null); return }
    c.status = ST.Approved; c.qcHeadDecision = ST.Approved
    const a = activityRows.find(x => x.activity === c.activity); let ms = ''
    if (a) { a.status = ST.Completed; a.progress = 100; a.actualFinish = today(); const [, t, n] = a.activity.split('-'); const i = Number(n) / 10 - 1; const m = milestoneRows.find(x => x.milestone === `MS-${t}-${i + 3}`); if (m) { m.status = ST.Achieved; m.actualDate = today(); ms = m.milestone } const tw = towerRows.find(x => x.tower === `CR-${t}`); if (tw) { tw.constructionStage = STAGE_NAMES[i] ?? tw.constructionStage; tw.lastSlabCastOn = today() } }
    const rf = rfiRows.find(x => x.rfi === c.rfi); if (rf) rf.status = ST.Approved
    addDoc(S.docType.checklist, c.checklist, c.activity, ST.Approved, 'QM'); commit(); toast(fill(T.approved, { c: c.checklist, m: ms })); setOpen(null)
  }
  const decideLot = (l: InspectionLot, step: 'dept' | 'head') => {
    const d = ud[l.lot]?.d || ST.Accept; const r = [...runGuards('lot', 'decide', l, { step, decision: d, remark: ud[l.lot]?.r ?? '' })]; setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    if (step === 'dept') { l.deptQc = ST.Approved } else { l.qcHead = d === ST.Reject ? ST.Rejected : ST.Approved; l.usageDecision = d; l.deviationRemark = ud[l.lot]?.r ?? ''; l.status = ST.Decided; const g = grnRows.find(x => x.grn === l.grn); if (g) g.stockType = d === ST.Reject ? ST.Blocked : ST.Unrestricted }
    addDoc(S.docType.usageDecision, l.lot, l.grn, d, 'QM'); commit(); toast(fill(T.decided, { lot: l.lot, d: step === 'dept' ? T.deptStep + ' ✓' : d }))
  }
  const matName = (m: string) => matRows.find(x => x.material === m)?.description ?? m
  return (
    <>
      <WorkbenchHeader wb="quality" />
      <Card>
        <Tabs tabs={(Object.keys(T.tabs) as K[]).map(k => ({ key: k, label: T.tabs[k] }))} value={tab} onChange={k => { setTab(k); setRes([]) }} />
        {res.length > 0 && !open && res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
        {tab === 'activity' && <Table rows={checklistRows} maxHeight="520px" rowTone={c => (c.status === ST.Submitted ? 'warn' : c.status === ST.Rejected ? 'bad' : '')} columns={[
          { key: 'c', label: T.checklist, render: c => <b>{c.checklist}</b> }, { key: 'a', label: T.activity, render: c => <span className="text-xs">{activityRows.find(a => a.activity === c.activity)?.description ?? c.activity}</span> },
          { key: 'o', label: T.ok, numeric: true, render: c => c.ok }, { key: 'n', label: T.notOk, numeric: true, render: c => c.notOk }, { key: 'p', label: T.photos, numeric: true, render: c => c.photos }, { key: 'r', label: T.rev, numeric: true, render: c => c.revision },
          { key: 's', label: T.status, render: c => <Badge value={c.status} /> },
          { key: 'x', label: '', nowrap: true, render: c => c.status === ST.Submitted ? <span className="flex gap-1"><Button size="sm" variant="primary" onClick={() => decide(c, true)}>{T.approve}</Button><Button size="sm" onClick={() => decide(c, false)}>{T.reject}</Button></span> : c.status !== ST.Approved ? <Button size="sm" onClick={() => start(c)}>{T.open}</Button> : null }]} />}
        {tab === 'material' && <Table rows={lotRows} rowTone={l => (l.status === ST.Open && l.pendingHours > 48 ? 'bad' : '')} columns={[
          { key: 'l', label: T.lot, render: l => <b>{l.lot}</b> }, { key: 'm', label: T.material, render: l => matName(l.material) }, { key: 'c', label: T.category, render: l => <span className="text-xs">{l.category}</span> },
          { key: 'b', label: T.lab, render: l => <Badge value={l.labResult} /> }, { key: 'd', label: T.dept, render: l => l.deptQc }, { key: 'h', label: T.head, render: l => <Badge value={l.qcHead} /> }, { key: 'p', label: T.hours, numeric: true, render: l => l.pendingHours },
          { key: 'u', label: T.decision, render: l => l.status === ST.Open ? <span className="flex flex-wrap gap-1"><Select className="!min-h-[28px] !w-auto !py-0 text-xs" value={ud[l.lot]?.d ?? ST.Accept} onChange={e => setUd(x => ({ ...x, [l.lot]: { d: e.target.value, r: x[l.lot]?.r ?? '' } }))} options={[ST.Accept, ST.AcceptWithDeviation, ST.Reject, ST.SendBack]} /><Input className="!min-h-[28px] !w-36 !py-0 text-xs" placeholder={T.remark} value={ud[l.lot]?.r ?? ''} onChange={e => setUd(x => ({ ...x, [l.lot]: { d: x[l.lot]?.d ?? ST.Accept, r: e.target.value } }))} /></span> : <Badge value={l.usageDecision} /> },
          { key: 'x', label: '', nowrap: true, render: l => l.status === ST.Open ? <span className="flex gap-1">{l.category === ST.BDepartment && l.deptQc !== ST.Approved && <Button size="sm" onClick={() => decideLot(l, 'dept')}>{T.deptStep}</Button>}<Button size="sm" variant="primary" onClick={() => decideLot(l, 'head')}>{T.headStep}</Button></span> : null }]} />}
        {tab === 'rfi' && <><Table rows={rfiRows} columns={[{ key: 'r', label: T.rfi, render: r => <b>{r.rfi}</b> }, { key: 'a', label: T.activity, render: r => r.activity }, { key: 'l', label: S.inv.facing, render: r => r.location }, { key: 'q', label: T.qtyFormula, render: r => r.quantityNoLBH }, { key: 'n', label: T.qty, numeric: true, render: r => r.qty }, { key: 'd', label: T.date, render: r => dd(r.inspectionDate) }, { key: 's', label: '', render: r => <Badge value={r.status} /> }]} />
          <h3 className="mt-3">{T.dpr}</h3><Table rows={dprRows.slice(0, 24)} columns={[{ key: 'd', label: T.date, render: r => dd(r.date) }, { key: 'a', label: T.activity, render: r => r.activity }, { key: 'q', label: T.qty, numeric: true, render: r => `${r.qtyDone} ${r.unit}` }, { key: 'm', label: T.manpower, numeric: true, render: r => r.manpower }, { key: 'r', label: T.remarks, render: r => r.remarks }, { key: 's', label: '', render: r => <Badge value={r.status} /> }]} /></>}
      </Card>
      <Modal wide open={!!open} onClose={() => setOpen(null)} title={open ? `${open.checklist} · ${activityRows.find(a => a.activity === open.activity)?.description ?? ''}` : ''} actions={<><Button onClick={() => setOpen(null)}>{S.client.cancel}</Button><Button variant="primary" onClick={submit}>{T.submit}</Button></>}>
        {res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
        <Table rows={T.pointsList.map((p, i) => ({ p, i }))} columns={[{ key: 'p', label: T.point, render: x => x.p }, { key: 'r', label: T.result, render: x => <span className="flex gap-1">{[ST.OK, ST.NotOK, ST.NA].map(v => <button key={v} type="button" onClick={() => setPts(a => a.map((y, j) => (j === x.i ? v : y)))} className={`rounded-pill border px-2 py-0.5 text-xs ${pts[x.i] === v ? (v === ST.NotOK ? 'border-bad bg-bad text-white' : 'border-primary bg-primary text-white') : 'border-line'}`}>{v}</button>)}</span> },
          { key: 'f', label: T.photo, render: x => <Field label=""><span className="flex items-center gap-1 text-xs"><input type="checkbox" className="!min-h-0" checked={!!photo[x.i]} onChange={e => setPhoto(a => a.map((y, j) => (j === x.i ? e.target.checked : y)))} />{T.addPhoto}</span></Field> }]} />
      </Modal>
    </>
  )
}
