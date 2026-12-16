import { useState } from 'react'
import { S } from '../../strings'
import { landRows, type LandParcel } from '../../data/land'
import { landownerRows } from '../../data/landowner'
import { vendRows } from '../../data/vend'
import { addDoc, audit, commit, toast, useStore } from '../../store/session'
import { runGuards, type CheckResult } from '../../lib/rules'
import { fill, lakh, money, num, sum } from '../../lib/format'
import { Badge, Button, Card, Field, Grid, Input, RuleBox, StatCard, Steps, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

const FLOW: string[] = [ST.Draft, ST.LegalReview, ST.LegalApproved, ST.OwnerCheck, ST.AdvancePaid, ST.DeedRegistered]
export function Land() {
  useStore()
  const T = S.land
  const [sel, setSel] = useState<LandParcel>(landRows[1])
  const [amt, setAmt] = useState('15000000')
  const [res, setRes] = useState<CheckResult[]>([])
  const owners = landownerRows.filter(o => o.land === sel.landId)
  const legal = (ok: boolean) => { sel.legalStatus = ok ? ST.Approved : ST.SentBack; sel.status = ok ? ST.LegalApproved : ST.Draft; audit(ok ? T.legalApprove : T.sendBack, sel.landId); commit() }
  const verify = () => { const r = runGuards('land', 'pay', sel).filter(x => x.id === 'R-FI-11' || x.id === 'R-FI-12'); setRes(r); sel.ownerCheck = r.some(x => x.ok === false) ? ST.Mismatch : ST.Matched; if (sel.status === ST.LegalApproved) sel.status = ST.OwnerCheck; commit() }
  const pay = () => {
    const r = runGuards('land', 'pay', sel); setRes(r); if (r.some(x => x.ok === false)) { commit(); return }
    sel.advancePaid += Number(amt); sel.status = ST.AdvancePaid; const gl = sel.treatment === ST.Capitalised ? T.glAsset : T.glStock
    addDoc(S.docType.landAdvance, 'LA-' + sel.landId, sel.landId, money(Number(amt)), 'FI'); commit(); toast(fill(T.paid, { amt: lakh(Number(amt)), land: sel.landId, gl }))
  }
  const fixOwner = (id: string) => { const o = landownerRows.find(x => x.ownerLine === id); if (o) { o.bankAccountName = o.ownerName; o.match = ST.Matched } commit(); toast(T.fixed) }
  const deed = () => { sel.deedUploaded = ST.Yes; sel.status = ST.DeedRegistered; commit(); toast(fill(T.deedDone, { land: sel.landId })) }
  return (
    <>
      <WorkbenchHeader wb="land" />
      <Grid cols={4}><StatCard label={T.parcels} value={landRows.length} /><StatCard label={T.area} value={num(sum(landRows, l => l.areaBigha))} /><StatCard label={T.deal} value={lakh(sum(landRows, l => l.dealValue))} /><StatCard label={T.advance} value={lakh(sum(landRows, l => l.advancePaid))} /></Grid>
      <Card className="mt-3"><Table rows={landRows} onRow={l => { setSel(l); setRes([]) }} selected={l => l.landId === sel.landId} columns={[
        { key: 'i', label: '#', render: l => <b>{l.landId}</b> }, { key: 'v', label: T.village, render: l => l.village }, { key: 'k', label: T.khasra, render: l => l.khasraNos }, { key: 'a', label: T.area, numeric: true, render: l => l.areaBigha },
        { key: 'd', label: T.deal, numeric: true, render: l => lakh(l.dealValue) }, { key: 'p', label: T.advance, numeric: true, render: l => lakh(l.advancePaid) }, { key: 'l', label: T.legal, render: l => <Badge value={l.legalStatus} /> },
        { key: 'o', label: T.owner, render: l => <Badge value={l.ownerCheck} /> }, { key: 't', label: T.treatment, render: l => <span className="text-xs">{l.treatment}</span> }, { key: 's', label: T.status, render: l => <Badge value={l.status} /> }]} /></Card>
      <Card className="mt-3" title={`${sel.landId} · ${sel.village} · ${vendRows.find(v => v.vendor === sel.sellerVendor)?.name ?? ''}`}>
        <Steps current={FLOW.indexOf(sel.status)} steps={FLOW.map((s, i) => ({ label: s, done: i < FLOW.indexOf(sel.status) }))} />
        <h3 className="mt-2">{T.owners}</h3>
        <Table rows={owners} rowTone={o => (o.match === ST.Mismatch ? 'bad' : '')} columns={[{ key: 'n', label: T.ownerName, render: o => o.ownerName }, { key: 's', label: T.share, numeric: true, render: o => `${o.share}%` }, { key: 'p', label: T.pan, render: o => o.pan }, { key: 'a', label: T.aadhaar, render: o => o.aadhaarName }, { key: 'b', label: T.bankName, render: o => o.bankAccountName }, { key: 'm', label: T.match, render: o => <Badge value={o.match} /> }, { key: 'x', label: '', render: o => (o.match === ST.Mismatch ? <Button size="sm" onClick={() => fixOwner(o.ownerLine)}>{T.fixName}</Button> : null) }]} />
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <Button onClick={() => legal(true)}>{T.legalApprove}</Button><Button onClick={() => legal(false)}>{T.sendBack}</Button><Button onClick={verify}>{T.verify}</Button>
          <Field label={T.payAmt}><Input type="number" value={amt} onChange={e => setAmt(e.target.value)} className="!w-40" /></Field><Button variant="primary" onClick={pay}>{T.pay}</Button><Button onClick={deed} disabled={sel.status !== ST.AdvancePaid}>{T.deed}</Button>
        </div>
        {res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
      </Card>
    </>
  )
}
