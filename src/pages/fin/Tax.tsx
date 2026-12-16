import { useState } from 'react'
import { S } from '../../strings'
import { tds26Rows, type TdsReconLine } from '../../data/tds26'
import { gstcodeRows } from '../../data/gstcode'
import { custRows } from '../../data/cust'
import { vendRows } from '../../data/vend'
import { audit, commit, toast, useStore } from '../../store/session'
import { runGuards, type CheckResult } from '../../lib/rules'
import { api } from '../../lib/api'
import { fill, lakh, money, sum } from '../../lib/format'
import { Badge, Button, Card, Field, Grid, RuleBox, Select, StatCard, Table, Tabs } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

type K = 'tds' | 'gst' | 'q'
const name = (c: string) => custRows.find(x => x.customer === c)?.name ?? c
export function Tax() {
  useStore()
  const T = S.tax
  const [tab, setTab] = useState<K>('tds')
  const [state, setState] = useState<string>(ST.Delhi)
  const [code, setCode] = useState<string>(ST.CGSTPlusSGST)
  const [res, setRes] = useState<CheckResult[]>([])
  const remind = (l: TdsReconLine) => { api.sendWhatsApp(l.line); audit(T.remind, l.line, name(l.customer)); commit(); toast(fill(T.reminded, { c: name(l.customer), amt: money(l.difference) })) }
  const test = () => { setRes(runGuards('apinv', 'post', {}, { registered: state !== ST.Unregistered, sameState: state === ST.UttarPradesh, used: code }).filter(r => r.id === 'R-FI-05')); commit() }
  return (
    <>
      <WorkbenchHeader wb="tax" />
      <Grid cols={3}><StatCard label={T.matched} value={tds26Rows.filter(x => x.status === ST.Matched).length} tone="up" /><StatCard label={T.short} value={tds26Rows.filter(x => x.status !== ST.Matched).length} tone="dn" /><StatCard label={T.diff} value={lakh(sum(tds26Rows, x => x.difference))} /></Grid>
      <Card className="mt-3">
        <Tabs tabs={(Object.keys(T.tabs) as K[]).map(k => ({ key: k, label: T.tabs[k] }))} value={tab} onChange={k => { setTab(k); setRes([]) }} />
        {tab === 'tds' && <Table rows={[...tds26Rows].sort((a, b) => b.difference - a.difference)} maxHeight="520px" rowTone={x => (x.status !== ST.Matched ? 'bad' : '')} columns={[
          { key: 'c', label: S.col.cust, render: x => name(x.customer) }, { key: 's', label: S.col.so, render: x => x.salesOrder }, { key: 'b', label: T.books, numeric: true, render: x => money(x.booksTds) }, { key: 'a', label: T.as26, numeric: true, render: x => money(x.n26as16bTds) },
          { key: 'd', label: T.diff, numeric: true, render: x => money(x.difference) }, { key: 'f', label: T.form, render: x => x.form16bReceived }, { key: 'st', label: T.status, render: x => <Badge value={x.status} /> },
          { key: 'x', label: '', render: x => (x.status !== ST.Matched ? <Button size="sm" onClick={() => remind(x)}>{T.remind}</Button> : null) }]} />}
        {tab === 'gst' && <><div className="mb-2 flex flex-wrap items-end gap-2"><Field label={T.testState}><Select value={state} onChange={e => setState(e.target.value)} options={[ST.UttarPradesh, ST.Delhi, ST.Maharashtra, ST.Unregistered]} /></Field><Field label={T.testCode}><Select value={code} onChange={e => setCode(e.target.value)} options={[ST.CGSTPlusSGST, ST.IGST, ST.NoGSTCode]} /></Field><Button variant="primary" onClick={test}>{T.run}</Button></div>
          {res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}
          <Table rows={gstcodeRows} columns={[{ key: 'd', label: T.doc, render: g => g.document }, { key: 'c', label: T.custState, render: g => g.customerState }, { key: 'e', label: T.expected, render: g => g.expected }, { key: 'u', label: T.used, render: g => g.used }, { key: 'r', label: T.result, render: g => <Badge value={g.expected === g.used ? ST.OK : ST.Blocked} /> }]} /></>}
        {tab === 'q' && <Table rows={vendRows.filter(v => v.tdsSection === ST.N194Q)} columns={[{ key: 'v', label: T.vendor, render: v => v.name }, { key: 'y', label: T.ytd, numeric: true, render: v => lakh(v.purchasesYtd) }, { key: 'a', label: T.applies, render: v => <Badge value={v.purchasesYtd > 5000000 ? ST.Yes : ST.No} /> }, { key: 'r', label: T.rate, render: v => (v.purchasesYtd > 5000000 ? '0.1%' : '—') }]} />}
      </Card>
    </>
  )
}
