// Entity: Payment runs — FI02 - Account Payable. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PaymentRun {
  runId: string
  runDate: string
  bank: string
  invoices: number
  amount: number
  maker: string
  checker: string
  utrsReceived: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const payrunMeta: EntityMeta = {"key":"payrun","file":"payrun","type":"PaymentRun","title":"Payment runs","module":"FI","area":"FI02 - Account Payable","idField":"runId","master":false,"report":false,"transactional":true,"origins":["FI02D02-01","FI02D02-02","FI02D02-03","FI02D02-04","FI02D02-05","FI02D03-01","FI02D05-01","FI10D09-01"],"fields":[{"name":"runId","label":"Run ID","kind":"text"},{"name":"runDate","label":"Run date","kind":"date"},{"name":"bank","label":"Bank","kind":"ref","ref":"bank"},{"name":"invoices","label":"Invoices","kind":"qty"},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"maker","label":"Maker","kind":"person"},{"name":"checker","label":"Checker","kind":"person"},{"name":"utrsReceived","label":"UTRs received","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Proposed","Approved","Sent to bank","Paid"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const payrunSpec: EntitySpec = {"runId":{"label":"Run ID","required":true},"runDate":{"label":"Run date","type":"date"},"bank":{"label":"Bank"},"invoices":{"label":"Invoices","type":"number","min":0},"amount":{"label":"Amount ₹","type":"money","min":0},"maker":{"label":"Maker"},"checker":{"label":"Checker"},"utrsReceived":{"label":"UTRs received","type":"number","min":0},"status":{"label":"Status","enum":["Proposed","Approved","Sent to bank","Paid"]}}

export const payrunRules: RuleSpec[] = [{"origin":"FI02D02-04","id":"R-FI-09","cls":"completeness / maker-checker","kind":"guard","title":"Payment maker ≠ checker","logic":"The person who proposed the run cannot approve it; above ₹50 lakh needs CFO.","on":"approve","check":"makerChecker"},{"origin":"FI02D02-04","id":"R-FI-09","cls":"completeness / maker-checker","kind":"guard","title":"Payment maker ≠ checker","logic":"The person who proposed the run cannot approve it; above ₹50 lakh needs CFO.","on":"approve","check":"approverByAmount","params":{"cfoAbove":5000000}},{"origin":"FI02D02-01","id":"PAYRUN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI02D02-01","id":"PAYRUN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Proposed","Approved","Sent to bank","Paid"],"title":"Status flow","logic":"Proposed → Approved → Sent to bank → Paid"},{"origin":"FI02D02-01","id":"PAYRUN-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI02D02-01","id":"PAYRUN-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI02D02-01","id":"PAYRUN-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of House banks and accounts"},{"origin":"FI02D02-01","id":"PAYRUN-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"FI02D02-01","id":"PAYRUN-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI02D02-01","id":"PAYRUN-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI02D02-01","id":"PAYRUN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Treasury, Finance Head"},{"origin":"FI02D02-01","id":"PAYRUN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI02D02-01","id":"PAYRUN-REF-bank","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"bank","ref":"bank","title":"Bank must exist","logic":"Bank must exist in House banks and accounts; referenced records cannot be deleted"}]

export const payrunRows: PaymentRun[] = [
  {"runId":"PR-1210","runDate":"2026-12-10","bank":"ICI01","invoices":9,"amount":48200000,"maker":"Accounts Payable","checker":"CFO","utrsReceived":9,"status":"Paid","createdBy":"D. Chauhan","createdOn":"2026-12-10","changedOn":"2026-12-10"}
]
