// Entity: Profit and loss (Schedule III) — FI10 - Report. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface StatementLine {
  line: string
  currentMonth: number
  ytd: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const fsMeta: EntityMeta = {"key":"fs","file":"fs","type":"StatementLine","title":"Profit and loss (Schedule III)","module":"FI","area":"FI10 - Report","idField":"line","master":false,"report":true,"transactional":false,"origins":["FI09A01-01","FI09A03-01","FI09A04-01","FI09A07-01","FI09A09-01","FI09A09-02","FI09A09-03","FI10A01-01","FI10A02-01","FI10A03-01","FI10B01-01","FI10B02-01","FI10B03-01","FI10B04-01","FI10B05-01","FI10D05-01","FI10D06-01"],"fields":[{"name":"line","label":"Line","kind":"text"},{"name":"currentMonth","label":"Current month ₹","kind":"money"},{"name":"ytd","label":"YTD ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const fsSpec: EntitySpec = {"line":{"label":"Line","required":true},"currentMonth":{"label":"Current month ₹","type":"number"},"ytd":{"label":"YTD ₹","type":"number"},"status":{"label":"Status","enum":["Active"]}}

export const fsRules: RuleSpec[] = [{"origin":"FI09A04-01","id":"R-FI-17","cls":"completeness / maker-checker","kind":"guard","title":"Close checklist","logic":"Period closes only when every close task is Done.","on":"closePeriod","check":"closeTasksDone"},{"origin":"FI09A01-01","id":"FS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI09A01-01","id":"FS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI09A01-01","id":"FS-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI09A01-01","id":"FS-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI09A01-01","id":"FS-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"FI09A01-01","id":"FS-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI09A01-01","id":"FS-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI09A01-01","id":"FS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: System, General Ledger, Finance Head"},{"origin":"FI09A01-01","id":"FS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const fsRows: StatementLine[] = [
  {"line":"Revenue from operations — unit sales (POC)","currentMonth":463577776,"ytd":3894053318,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-10-23","changedOn":"2026-12-12"},
  {"line":"Revenue from operations — rent and CAM","currentMonth":21012441,"ytd":176504504,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-07-22","changedOn":"2026-11-22"},
  {"line":"Revenue — infra RA bills","currentMonth":101000000,"ytd":848400000,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-09-16","changedOn":"2026-11-27"},
  {"line":"Other income — interest on delayed payment","currentMonth":743395,"ytd":6244518,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-12-15","changedOn":"2026-12-03"},
  {"line":"Cost of construction recognised","currentMonth":-315232888,"ytd":-2647956259,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-09-28","changedOn":"2026-11-25"},
  {"line":"Employee benefits expense","currentMonth":-21400000,"ytd":-179760000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-09-28","changedOn":"2026-11-30"},
  {"line":"Finance costs","currentMonth":-38600000,"ytd":-324240000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-02","changedOn":"2026-11-27"},
  {"line":"Depreciation","currentMonth":-6200000,"ytd":-52080000,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-12-15","changedOn":"2026-12-03"},
  {"line":"Other expenses (marketing, brokerage)","currentMonth":-18900000,"ytd":-158760000,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-09-19","changedOn":"2026-12-09"}
]
