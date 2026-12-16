import { useState } from 'react'
import { S } from '../../strings'
import { fsRows } from '../../data/fs'
import { bankRows } from '../../data/bank'
import { closeRows } from '../../data/close'
import { periodRows } from '../../data/period'
import { rcptRows } from '../../data/rcpt'
import { audit, commit, toast, useStore } from '../../store/session'
import { runGuards, type CheckResult } from '../../lib/rules'
import { dd, fill, lakh, money, sum } from '../../lib/format'
import { Badge, Button, Card, Grid, RuleBox, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { ST } from '../../data/codes'

export function Financials() {
  useStore()
  const T = S.fin
  const [res, setRes] = useState<CheckResult[]>([])
  const net = sum(fsRows, f => f.currentMonth)
  const per = periodRows.find(x => x.status === ST.Open)
  const closeIt = () => { const r = runGuards('fs', 'closePeriod', {}); setRes(r); if (r.some(x => x.ok === false) || !per) { commit(); return } per.status = ST.Closed; per.fiOpen = ST.Closed; per.mmOpen = ST.Closed; audit(T.closePeriod, per.period); commit(); toast(fill(T.closed, { p: per.period })) }
  return (
    <>
      <WorkbenchHeader wb="fin" actions={<Button variant="primary" disabled={!per} onClick={closeIt}>{fill(T.closePeriod, { p: per?.period ?? '' })}</Button>} />
      <Grid cols={3}><StatCard label={T.net} value={lakh(net)} tone={net >= 0 ? 'up' : 'dn'} /><StatCard label={T.escrow} value={lakh(sum(rcptRows.filter(r => r.status === ST.Posted), r => r.escrowRera70))} hint={T.escrowHint} /><StatCard label={T.banks} value={lakh(sum(bankRows, b => b.balance))} /></Grid>
      {res.length > 0 && <Card className="mt-3">{res.map(r => <RuleBox key={r.id + r.msg} r={r} />)}</Card>}
      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Card title={T.pl}><Table rows={fsRows} columns={[{ key: 'l', label: T.line, render: f => f.line }, { key: 'm', label: T.month, numeric: true, render: f => lakh(f.currentMonth) }, { key: 'y', label: T.ytd, numeric: true, render: f => lakh(f.ytd) }]} />
          <div className="mt-2 flex justify-between border-t border-line pt-2 font-display text-[20px] font-semibold"><span>{T.net}</span><span>{lakh(net)}</span></div></Card>
        <div className="grid content-start gap-3">
          <Card title={T.banks}><Table rows={bankRows} columns={[{ key: 'a', label: T.account, render: b => <b>{b.accountId}</b> }, { key: 'b', label: S.col.mode, render: b => b.bank }, { key: 't', label: T.type, render: b => <span className="text-xs">{b.type}</span> }, { key: 'v', label: T.balance, numeric: true, render: b => money(b.balance) }]} /></Card>
          <Card title={T.close}><Table rows={closeRows} columns={[{ key: 't', label: T.task, render: c => c.task }, { key: 'o', label: T.owner, render: c => c.owner }, { key: 'd', label: S.pay.due, render: c => dd(c.due) }, { key: 's', label: '', render: c => <Badge value={c.status} /> }, { key: 'x', label: '', render: c => (c.status !== ST.Done ? <Button size="sm" onClick={() => { c.status = ST.Done; commit() }}>{T.markDone}</Button> : null) }]} /></Card>
        </div>
      </div>
    </>
  )
}
