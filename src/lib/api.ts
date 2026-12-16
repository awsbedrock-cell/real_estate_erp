// API seam — mock implementations of the external interfaces (C4C order sync, IRP e-invoice, WhatsApp, bank H2H, VAN, POS).
// Swap these bodies for real HTTP calls; screens only ever call api.*.
import { intfRows } from '../data/intf'
import { session, nextNo } from '../store/session'
import { ri, today } from './format'
import { ST } from '../data/codes'

function log(iface: string, object: string, direction: string = ST.Outbound) {
  const ms = ri(300, 1400)
  intfRows.unshift({ message: nextNo('MSG', 990100), interface: iface, direction, object, timestamp: today(), responseMs: ms, attempts: 1, error: ST.Dash, status: ST.Success, createdBy: session.role, createdOn: today(), changedOn: today() })
  return ms
}
const hex = (n: number) => Array.from({ length: n }, () => ri(0, 15).toString(16)).join('')
export const api = {
  syncOrderToErp(salesOrder: string) { return log(ST.C4CSAPOrder, salesOrder) },
  generateIrn(invoice: string) { const ms = log(ST.IRPEInvoiceCygnetGSP, invoice); const irn = hex(16); return { irn: irn.slice(0, 10) + '…' + irn.slice(-4), ackNo: '1126' + ri(10000000, 99999999), ms } },
  sendWhatsApp(doc: string) { return log(ST.WhatsAppDemand, doc) },
  bankHostToHost(runId: string) { log(ST.BankH2HPayment, runId); return 'UTR' + ri(100000000, 999999999) },
  vanCollection(ref: string) { return log(ST.BankVANCollection, ref, ST.Inbound) },
  pullPosSales(lease: string) { return log(ST.POSSalesPathfinder, lease, ST.Inbound) },
}
