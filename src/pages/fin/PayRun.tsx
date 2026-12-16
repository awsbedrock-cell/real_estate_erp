import { useState } from 'react'
import { S } from '../../strings'
import { apinvRows, type VendorInvoice } from '../../data/apinv'
import { vendRows } from '../../data/vend'
import { payrunRows } from '../../data/payrun'
import { approvalRows } from '../../data/approval'
import { addDoc, commit, session, toast, useStore } from '../../store/session'
import { ruleParam, runGuards } from '../../lib/rules'
import { addDays, dd, fill, lakh, money, sum, today } from '../../lib/format'
import { Badge, Button, Card, Field, Grid, Input, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ROLE, ST } from '../../data/codes'

const vName = (v: string) => vendRows.find(x => x.vendor === v)?.name ?? v
export function PayRun() {
  useStore()
  const T = S.pay
  const [cap, setCap] = useState('30000000')
  const [skip, setSkip] = useState<Record<string, boolean>>({})
  const win = ruleParam('apinv', 'msmePriority', 'windowDays')
  const open = apinvRows.filter(a => a.status !== ST.Paid)
  const msme = (a: VendorInvoice) => vendRows.find(v => v.vendor === a.vendor)?.msmeClass !== ST.Dash
  const prio = (a: VendorInvoice) => (msme(a) && a.msmeDaysTo45 <= win ? 1 : a.dueDate < today() ? 2 : a.dueDate <= addDays(today(), win) ? 3 : 4)
  let left = Number(cap)
  const prop = open.map(a => { const why = runGuards('apinv', 'pay', a, {}, false).find(r => r.ok === false); return { a, why: why?.msg ?? '', p: prio(a) } }).sort((x, y) => x.p - y.p || x.a.dueDate.localeCompare(y.a.dueDate))
    .map(x => { const inc = !x.why && !skip[x.a.invoiceDoc] && x.a.netPayable <= left; if (inc) left -= x.a.netPayable; return { ...x, inc } })
  const runIt = () => {
    const pay = prop.filter(x => x.inc); if (!pay.length) return; runGuards('apinv', 'propose', {}, {}); const amt = sum(pay, x => x.a.netPayable)
    const id = 'PR-' + (1211 + payrunRows.length)
    payrunRows.unshift({ runId: id, runDate: today(), bank: 'ICI01', invoices: pay.length, amount: amt, maker: session.role, checker: '', utrsReceived: 0, status: ST.Proposed, createdBy: session.role, createdOn: today(), changedOn: today() })
    approvalRows.unshift({ id: 'WF' + (70100 + approvalRows.length), m: 'FI', type: ST.PaymentRun, doc: id, what: `${pay.length} vendor invoices · MSME first`, amt, role: amt > ruleParam('payrun', 'approverByAmount', 'cfoAbove') ? ROLE.CFO : ROLE.FinanceHead, age: 0, rule: 'R-FI-09', st: ST.Pending, maker: session.role, pay: pay.map(x => x.a.invoiceDoc) })
    addDoc(S.docType.paymentRun, id, `${pay.length}`, money(amt), 'FI'); commit(); toast(fill(T.proposed, { id, n: pay.length, amt: lakh(amt) }))
  }
  const pl = ['', T.p1, T.p2, T.p3, T.p4]
  return (
    <>
      <WorkbenchHeader wb="payrun" actions={<><Field label={T.cap}><Input type="number" value={cap} onChange={e => setCap(e.target.value)} className="!w-36" /></Field><Button variant="primary" onClick={runIt}>{T.propose}</Button></>} />
      <Grid cols={3}><StatCard label={T.open} value={lakh(sum(open, a => a.netPayable))} /><StatCard label={T.msme} value={open.filter(a => msme(a) && a.msmeDaysTo45 <= win).length} tone="dn" /><StatCard label={T.blocked} value={prop.filter(x => x.why).length} /></Grid>
      <Card className="mt-3" title={T.proposal}><Table rows={prop} maxHeight="520px" rowTone={x => (x.why ? 'bad' : x.p === 1 ? 'warn' : '')} columns={[
        { key: 'i', label: T.include, render: x => <input type="checkbox" className="!min-h-0" disabled={!!x.why} checked={x.inc} onChange={e => setSkip(s => ({ ...s, [x.a.invoiceDoc]: !e.target.checked }))} /> },
        { key: 'd', label: T.inv, render: x => <b>{x.a.invoiceDoc}</b> }, { key: 'v', label: T.vendor, render: x => vName(x.a.vendor) }, { key: 'p', label: T.priority, render: x => <span className="text-xs">{pl[x.p]}</span> },
        { key: 'u', label: T.due, render: x => dd(x.a.dueDate) }, { key: 'm', label: T.days, numeric: true, render: x => (msme(x.a) ? x.a.msmeDaysTo45 : '—') }, { key: 'n', label: T.net, numeric: true, render: x => money(x.a.netPayable) },
        { key: 'w', label: T.why, render: x => <span className="text-xs text-bad">{x.why}</span> }]} /></Card>
      <Card className="mt-3" title={T.runs}><Table rows={payrunRows} columns={[{ key: 'r', label: T.run, render: r => <b>{r.runId}</b> }, { key: 'd', label: T.due, render: r => dd(r.runDate) }, { key: 'n', label: T.inv, numeric: true, render: r => r.invoices }, { key: 'a', label: T.amount, numeric: true, render: r => lakh(r.amount) }, { key: 'm', label: T.maker, render: r => r.maker }, { key: 'c', label: T.checker, render: r => r.checker }, { key: 'u', label: T.utr, numeric: true, render: r => r.utrsReceived }, { key: 's', label: '', render: r => <Badge value={r.status} /> }]} /></Card>
    </>
  )
}
