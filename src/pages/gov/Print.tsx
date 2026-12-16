import { useState } from 'react'
import { S } from '../../strings'
import { demandRows } from '../../data/demand'
import { rcptRows } from '../../data/rcpt'
import { bookingRows } from '../../data/booking'
import { custRows } from '../../data/cust'
import { unitRows } from '../../data/unit'
import { poRows } from '../../data/po'
import { vendRows } from '../../data/vend'
import { matRows } from '../../data/mat'
import { plantRows as projectRows } from '../../data/plant'
import { demoCompany } from '../../data/company'
import { session, useStore } from '../../store/session'
import { addDays, dd, fill, money, num } from '../../lib/format'
import { Card, PageHeader, Tabs } from '../../components/ui'
import { ST } from '../../data/codes'

type K = 'demand' | 'receipt' | 'allot' | 'po'
function Letterhead({ title }: { title: string }) {
  return (
    <div className="mb-4 flex items-end justify-between border-b-2 border-primary-strong pb-3">
      <div><div className="font-display text-[26px] font-semibold leading-none">{session.company}</div><div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-subtle">{demoCompany.tagline}</div><div className="text-[11px] text-subtle">{demoCompany.address}</div></div>
      <div className="text-right"><div className="font-display text-[20px] font-semibold tracking-[0.12em] text-primary-strong">{title}</div><div className="text-[11px] text-subtle">{S.print.original}</div></div>
    </div>
  )
}
export function Print() {
  useStore()
  const T = S.print; const [tab, setTab] = useState<K>('demand')
  const d = demandRows.find(x => x.status === ST.Open || x.status === ST.Overdue) ?? demandRows[0]
  const b = bookingRows.find(x => x.salesOrder === d.salesOrder)!; const c = custRows.find(x => x.customer === b.customer)!
  const pj = projectRows.find(p => p.projectCode === b.project)!
  const r = rcptRows.find(x => x.status === ST.Posted)!; const rb = bookingRows.find(x => x.salesOrder === r.salesOrder)!; const rc = custRows.find(x => x.customer === r.customer)!
  const ab = bookingRows[bookingRows.length - 1]; const ac = custRows.find(x => x.customer === ab.customer)!; const au = unitRows.find(x => x.unit === ab.unit)!; const ap = projectRows.find(p => p.projectCode === ab.project)!
  const po = poRows.find(x => x.status === ST.Released) ?? poRows[0]; const v = vendRows.find(x => x.vendor === po.vendor)!; const m = matRows.find(x => x.material === po.materialService)
  const row = (l: string, val: string, bold = false) => <div className={`flex justify-between border-b border-line py-1 ${bold ? 'font-semibold' : ''}`}><span>{l}</span><span className="tabular-nums">{val}</span></div>
  return (
    <>
      <PageHeader title={S.wb.print.title} subtitle={S.wb.print.sub} />
      <Card>
        <Tabs tabs={(Object.keys(T.tabs) as K[]).map(k => ({ key: k, label: T.tabs[k] }))} value={tab} onChange={setTab} />
        <div className="mx-auto max-w-[760px] rounded-ctl border border-line bg-surface p-6 text-[13px] shadow-card">
          {tab === 'demand' && <><Letterhead title={T.demandTitle} />
            <div className="mb-3 flex justify-between"><div><b>{T.to}</b><br />{c.name}{c.coApplicant ? ` & ${c.coApplicant}` : ''}<br />{c.mobile}</div><div className="text-right">{T.date}: {dd(d.invoiceDate)}<br />{S.docType.invoice}: <b>{d.invoice}</b><br />{T.so}: {b.salesOrder} · {T.unit}: {b.unit}</div></div>
            <p>{fill(T.dear, { name: c.name })}</p><p className="my-2">{fill(T.demandBody, { m: d.milestone, p: pj.projectName, due: dd(d.dueDate) })}</p>
            {row(T.milestone, d.milestone)}{row(T.taxable, money(d.taxable))}{row(`${T.gst} ${b.gstRate}%`, money(d.gst))}{row(T.total, money(d.total), true)}
            <p className="mt-3 text-xs">{fill(T.pay, { van: 'AURUM' + b.salesOrder.slice(2) })}</p><p className="text-xs text-subtle">{T.interestNote}</p></>}
          {tab === 'receipt' && <><Letterhead title={T.receiptTitle} />
            <div className="mb-3 flex justify-between"><div>{S.docType.receipt}: <b>{r.receipt}</b></div><div>{T.date}: {dd(r.receiptDate)}</div></div>
            <p>{fill(T.receivedFrom, { name: rc.name, amt: money(r.amount), mode: r.mode, utr: r.utrChequeNo, so: `${rb.salesOrder} (${rb.unit})` })}</p>
            <div className="mt-2">{row(T.tdsLine, money(r.tds194ia))}{row(T.escrowLine, money(r.escrowRera70))}{row(T.total, money(r.amount + r.tds194ia), true)}</div></>}
          {tab === 'allot' && <><Letterhead title={T.allotTitle} />
            <div className="mb-3 flex justify-between"><div><b>{T.to}</b><br />{ac.name}{ac.coApplicant ? ` & ${ac.coApplicant}` : ''}</div><div className="text-right">{T.date}: {dd(ab.bookingDate)}<br />{T.so}: {ab.salesOrder}</div></div>
            <p>{fill(T.dear, { name: ac.name })}</p><p className="my-2">{fill(T.allotBody, { unit: au.unit, type: au.type, area: num(au.superAreaSqFt), carpet: num(au.carpetAreaSqFt), p: ap.projectName, plan: ab.paymentPlan })}</p>
            {row(T.value, money(ab.agreementValue))}{row(`${T.gst} ${ab.gstRate}%`, money(ab.gst))}{row(T.total, money(ab.totalConsideration), true)}
            <p className="mt-2 text-xs text-subtle">{fill(T.rera, { no: ap.reraRegistrationNo })}</p></>}
          {tab === 'po' && <><Letterhead title={T.poTitle} />
            <div className="mb-3 flex justify-between"><div><b>{T.vendor}</b><br />{v.name}<br />GSTIN {v.gstin}</div><div className="text-right">{S.p2p.po}: <b>{po.po}</b><br />{T.date}: {dd(po.createdOn)}<br />{dd(addDays(po.createdOn, 7))}</div></div>
            <div className="grid grid-cols-[1fr_80px_110px_130px] gap-1 border-b border-line py-1 font-semibold"><span>{T.item}</span><span className="text-right">{T.qty}</span><span className="text-right">{T.rate}</span><span className="text-right">{T.amount}</span></div>
            <div className="grid grid-cols-[1fr_80px_110px_130px] gap-1 border-b border-line py-1"><span>{m?.description ?? po.materialService}</span><span className="text-right">{num(po.qty)}</span><span className="text-right">{money(po.rate)}</span><span className="text-right">{money(po.value)}</span></div>
            <p className="mt-3 text-xs">{fill(T.terms, { p: po.project })}</p></>}
          <div className="mt-8 text-right text-xs">{fill(T.forCo, { co: session.company })}<br /><br />{T.sign}</div>
        </div>
      </Card>
    </>
  )
}
