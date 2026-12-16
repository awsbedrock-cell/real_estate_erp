import { useState } from 'react'
import { S } from '../../strings'
import { prRows, type PurchaseRequisition } from '../../data/pr'
import { poRows, type PurchaseOrder } from '../../data/po'
import { gateRows } from '../../data/gate'
import { grnRows } from '../../data/grn'
import { lotRows } from '../../data/lot'
import { apinvRows, type VendorInvoice } from '../../data/apinv'
import { vendRows } from '../../data/vend'
import { matRows } from '../../data/mat'
import { plantRows as projectRows } from '../../data/plant'
import { addDoc, audit, commit, session, toast, useStore } from '../../store/session'
import { inProject } from '../../store/db'
import { nextNumber, runGuards, type CheckResult } from '../../lib/rules'
import { dd, fill, lakh, money, num, today } from '../../lib/format'
import { Badge, Button, Card, Input, RuleBox, Select, Table, Tabs } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

type K = 'pr' | 'po' | 'gate' | 'inv'
const SAME = 'same', OTHER = 'other', UNREG = 'unreg'
const vName = (v: string) => vendRows.find(x => x.vendor === v)?.name ?? v
const mName = (m: string) => matRows.find(x => x.material === m)?.description ?? m
export function P2p() {
  useStore()
  const T = S.p2p
  const [tab, setTab] = useState<K>('po')
  const [res, setRes] = useState<CheckResult[]>([])
  const [line2, setLine2] = useState<Record<string, string>>({})
  const [chal, setChal] = useState<Record<string, string>>({})
  const [post, setPost] = useState<Record<string, string>>({})
  const [st, setSt] = useState<Record<string, string>>({})
  const done = (r: CheckResult[]) => { setRes(r); commit(); return r.some(x => x.ok === false) }
  const convert = (p: PurchaseRequisition) => {
    if (done(runGuards('pr', 'release', p, { value: p.value }))) return
    const m = matRows.find(x => x.material === p.material)!; const v = vendRows.find(x => x.type === (m.type === ST.Service ? ST.CivilContractor : ST.MaterialSupplier) && x.status === ST.Active)!
    const po: PurchaseOrder = { po: nextNumber('po'), vendor: v.vendor, project: p.project, type: m.type === ST.Service ? ST.WorkOrder : ST.MaterialPO, materialService: p.material, qty: p.qty, rate: p.value / p.qty, value: p.value, linesWithSameProject: ST.Yes, releaseLevel: p.value > 20000000 ? 'L3' : p.value > 2500000 ? 'L2' : 'L1', printedEMailed: ST.No, status: ST.PendingRelease, createdBy: session.role, createdOn: today(), changedOn: today() }
    poRows.unshift(po); p.status = ST.Converted; addDoc(S.docType.po, po.po, p.pr, mName(p.material), 'MM'); toast(fill(T.converted, { po: po.po, pr: p.pr })); setTab('po')
  }
  const release = (p: PurchaseOrder) => {
    const r = [...runGuards('po', 'save', p, { lineProject: line2[p.po] ?? p.project }), ...runGuards('po', 'release', p)]; if (done(r)) return
    p.status = ST.Released; p.printedEMailed = ST.Yes; audit(T.release, p.po); commit(); toast(fill(T.released, { po: p.po }))
  }
  const log = (p: PurchaseOrder) => { const ge = nextNumber('gate'); gateRows.unshift({ gateEntry: ge, project: p.project, vehicleNo: 'UP32HN' + (4000 + gateRows.length), vendor: p.vendor, po: p.po, challanNo: chal[p.po] || 'CH/' + (5000 + gateRows.length), inTime: '10:30', status: ST.In, createdBy: session.role, createdOn: today(), changedOn: today() }); addDoc(S.docType.gateEntry, ge, p.po, vName(p.vendor), 'MM'); commit(); toast(fill(T.logged, { ge, po: p.po })) }
  const grn = (g: typeof gateRows[number]) => {
    const p = poRows.find(x => x.po === g.po); if (!p) return
    const r = runGuards('grn', 'post', {}, { gateEntry: g.gateEntry, challan: g.challanNo, vendor: g.vendor, postingDate: post[g.gateEntry] || today() }); if (done(r)) return
    const no = nextNumber('grn'); grnRows.unshift({ grn: no, po: p.po, gateEntry: g.gateEntry, material: p.materialService, qty: p.qty, stockType: ST.QualityInspection, postingDate: post[g.gateEntry] || today(), status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() })
    const m = matRows.find(x => x.material === p.materialService); const lot = nextNumber('lot')
    lotRows.unshift({ lot, grn: no, material: p.materialService, category: m?.category ?? ST.AGeneral, labResult: ST.Pending, deptQc: m?.category === ST.BDepartment ? ST.Pending : ST.Dash, qcHead: ST.Pending, usageDecision: ST.Pending, deviationRemark: '', pendingHours: 0, status: ST.Open, createdBy: session.role, createdOn: today(), changedOn: today() })
    g.status = ST.GRNDone; p.status = ST.PartlyReceived; addDoc(S.docType.grn, no, p.po, mName(p.materialService), 'MM'); commit(); toast(fill(T.grnDone, { grn: no, lot }))
  }
  const check = (a: VendorInvoice) => {
    const p = poRows.find(x => x.po === a.poWo); const g = grnRows.filter(x => x.po === a.poWo).reduce((s, x) => s + x.qty, 0)
    const invQty = p ? Math.round(a.taxable / (p.rate || 1)) : 0; const state = st[a.invoiceDoc] || SAME
    const used = a.gstCode.startsWith('I') ? ST.IGST : a.gstCode.startsWith('C') ? ST.CGSTPlusSGST : ST.NoGSTCode
    const r = [...runGuards('apinv', 'post', a, { invPrice: p ? a.taxable / Math.max(1, invQty) : 0, poPrice: p?.rate ?? 0, invQty: a.type === ST.ContractorRABill ? 0 : invQty, grnQty: a.type === ST.ContractorRABill ? 0 : g, registered: state !== UNREG, sameState: state === SAME, used })]
    if (done(r)) { a.status = ST.Blocked; a.block = r.find(x => x.ok === false)!.id === 'R-FI-05' ? ST.GSTCodeMismatch : ST.PriceVariance; commit(); return }
    a.status = ST.Posted; a.block = ST.Dash; addDoc(S.docType.po, a.invoiceDoc, a.poWo, money(a.netPayable), 'FI'); commit(); toast(fill(T.posted, { doc: a.invoiceDoc }))
  }
  const prs = prRows.filter(p => inProject(p.project)); const pos = poRows.filter(p => inProject(p.project))
  return (
    <>
      <WorkbenchHeader wb="p2p" />
      <Card>
        <Tabs tabs={(Object.keys(T.tabs) as K[]).map(k => ({ key: k, label: T.tabs[k] }))} value={tab} onChange={k => { setTab(k); setRes([]) }} />
        {res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
        {tab === 'pr' && <Table rows={prs} columns={[
          { key: 'p', label: T.pr, render: p => <b>{p.pr}</b> }, { key: 'j', label: T.project, render: p => p.project }, { key: 'm', label: T.material, render: p => mName(p.material) }, { key: 'q', label: T.qty, numeric: true, render: p => num(p.qty) },
          { key: 'v', label: T.value, numeric: true, render: p => lakh(p.value) }, { key: 'a', label: T.approver, render: p => p.approver }, { key: 's', label: T.status, render: p => <Badge value={p.status} /> },
          { key: 'x', label: '', render: p => (p.status === ST.Released || p.status === ST.Draft ? <Button size="sm" onClick={() => convert(p)}>{T.convert}</Button> : null) }]} />}
        {tab === 'po' && <Table rows={pos} maxHeight="520px" columns={[
          { key: 'p', label: T.po, render: p => <b>{p.po}</b> }, { key: 'v', label: T.vendor, render: p => vName(p.vendor) }, { key: 't', label: T.type, render: p => <span className="text-xs">{p.type}</span> }, { key: 'm', label: T.material, render: p => mName(p.materialService) },
          { key: 'a', label: T.value, numeric: true, render: p => lakh(p.value) }, { key: 'l', label: T.level, render: p => p.releaseLevel }, { key: 's', label: T.status, render: p => <Badge value={p.status} /> },
          { key: 'j', label: T.lineProject, render: p => p.status === ST.PendingRelease ? <Select className="!min-h-[28px] !w-auto !py-0 text-xs" value={line2[p.po] ?? p.project} onChange={e => setLine2(x => ({ ...x, [p.po]: e.target.value }))} options={projectRows.map(x => x.projectCode)} /> : p.project },
          { key: 'x', label: '', nowrap: true, render: p => p.status === ST.PendingRelease ? <Button size="sm" variant="primary" onClick={() => release(p)}>{T.release}</Button> : p.status === ST.Released && p.type !== ST.WorkOrder && !gateRows.some(g => g.po === p.po && g.status === ST.In) ? <span className="flex gap-1"><Input className="!min-h-[28px] !w-24 !py-0 text-xs" placeholder={T.challan} value={chal[p.po] ?? ''} onChange={e => setChal(x => ({ ...x, [p.po]: e.target.value }))} /><Button size="sm" onClick={() => log(p)}>{T.logTruck}</Button></span> : null }]} />}
        {tab === 'gate' && <Table rows={gateRows.filter(g => inProject(g.project))} maxHeight="520px" columns={[
          { key: 'g', label: T.gate, render: g => <b>{g.gateEntry}</b> }, { key: 'v', label: T.vehicle, render: g => g.vehicleNo }, { key: 'n', label: T.vendor, render: g => vName(g.vendor) }, { key: 'p', label: T.po, render: g => g.po }, { key: 'c', label: T.challan, render: g => g.challanNo },
          { key: 's', label: T.status, render: g => <Badge value={g.status} /> },
          { key: 'x', label: '', nowrap: true, render: g => g.status === ST.In ? <span className="flex gap-1"><Input type="date" className="!min-h-[28px] !w-36 !py-0 text-xs" title={T.posting} value={post[g.gateEntry] ?? today()} onChange={e => setPost(x => ({ ...x, [g.gateEntry]: e.target.value }))} /><Button size="sm" variant="primary" onClick={() => grn(g)}>{T.grn}</Button></span> : null }]} />}
        {tab === 'inv' && <Table rows={apinvRows} maxHeight="520px" rowTone={a => (a.status === ST.Blocked ? 'bad' : '')} columns={[
          { key: 'd', label: T.inv, render: a => <b>{a.invoiceDoc}</b> }, { key: 'v', label: T.vendor, render: a => vName(a.vendor) }, { key: 't', label: T.type, render: a => <span className="text-xs">{a.type}</span> }, { key: 'p', label: T.po, render: a => a.poWo },
          { key: 'x', label: S.book.amount, numeric: true, render: a => money(a.taxable) }, { key: 'g', label: T.gst, render: a => <span className="text-xs">{a.gstCode}</span> }, { key: 'n', label: S.pay.net, numeric: true, render: a => money(a.netPayable) }, { key: 'b', label: '', render: a => (a.block !== ST.Dash ? <span className="text-xs text-bad">{a.block}</span> : null) },
          { key: 's', label: T.status, render: a => <Badge value={a.status} /> },
          { key: 'k', label: T.supplyState, render: a => <Select className="!min-h-[28px] !w-auto !py-0 text-xs" value={st[a.invoiceDoc] ?? SAME} onChange={e => setSt(x => ({ ...x, [a.invoiceDoc]: e.target.value }))} options={[{ value: SAME, label: T.same }, { value: OTHER, label: T.other }, { value: UNREG, label: T.unreg }]} /> },
          { key: 'y', label: '', render: a => <Button size="sm" onClick={() => check(a)}>{T.check}</Button> }]} />}
        <p className="mt-2 text-xs text-subtle">{dd(today())}</p>
      </Card>
    </>
  )
}
