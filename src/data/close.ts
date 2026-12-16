// Entity: Month-end close checklist — FI09 - Month end / Period End Activities. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CloseTask {
  task: string
  owner: string
  due: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const closeMeta: EntityMeta = {"key":"close","file":"close","type":"CloseTask","title":"Month-end close checklist","module":"FI","area":"FI09 - Month end / Period End Activities","idField":"task","master":false,"report":true,"transactional":false,"origins":["FI09A01-01","FI09A03-01","FI09A04-01","FI09A07-01","FI09A09-01","FI09A09-02","FI09A09-03","FI10A01-01","FI10A02-01","FI10A03-01","FI10B01-01","FI10B02-01","FI10B03-01","FI10B04-01","FI10B05-01","FI10D05-01","FI10D06-01"],"fields":[{"name":"task","label":"Task","kind":"text"},{"name":"owner","label":"Owner","kind":"person"},{"name":"due","label":"Due","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Done","Open"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const closeSpec: EntitySpec = {"task":{"label":"Task","required":true},"owner":{"label":"Owner"},"due":{"label":"Due","type":"date"},"status":{"label":"Status","enum":["Done","Open"]}}

export const closeRules: RuleSpec[] = [{"origin":"FI09A01-01","id":"CLOSE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI09A01-01","id":"CLOSE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Done","Open"],"title":"Status flow","logic":"Done → Open"},{"origin":"FI09A01-01","id":"CLOSE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI09A01-01","id":"CLOSE-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI09A01-01","id":"CLOSE-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"FI09A01-01","id":"CLOSE-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI09A01-01","id":"CLOSE-DUE-due","cls":"time-based jobs","kind":"flag","check":"overdue","field":"due","title":"Due passed","logic":"Open record with Due before today is flagged (nightly job)"},{"origin":"FI09A01-01","id":"CLOSE-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI09A01-01","id":"CLOSE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: System, General Ledger, Finance Head"},{"origin":"FI09A01-01","id":"CLOSE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const closeRows: CloseTask[] = [
  {"task":"Bank reconciliation (MT940) all accounts","owner":"","due":"","status":"Done","createdBy":"M. Tandon","createdOn":"2026-09-20","changedOn":"2026-11-29"},
  {"task":"RERA escrow 70% transfer check","owner":"","due":"","status":"Done","createdBy":"M. Tandon","createdOn":"2026-10-25","changedOn":"2026-11-20"},
  {"task":"TDS 194IA vs 26AS","owner":"","due":"","status":"Open","createdBy":"S. Srivastava","createdOn":"2026-08-11","changedOn":"2026-11-25"},
  {"task":"GR/IR clearing","owner":"","due":"","status":"Done","createdBy":"P. Iyer","createdOn":"2026-09-11","changedOn":"2026-12-10"},
  {"task":"Depreciation run","owner":"","due":"","status":"Done","createdBy":"N. Agarwal","createdOn":"2026-10-22","changedOn":"2026-12-07"},
  {"task":"Cost recognition at unit level","owner":"","due":"","status":"Done","createdBy":"S. Srivastava","createdOn":"2026-10-17","changedOn":"2026-11-21"},
  {"task":"Revenue recognition run (POC)","owner":"","due":"","status":"Open","createdBy":"M. Tandon","createdOn":"2026-11-16","changedOn":"2026-12-10"},
  {"task":"RE-FX periodic posting","owner":"","due":"","status":"Done","createdBy":"K. Rastogi","createdOn":"2026-12-07","changedOn":"2026-11-25"},
  {"task":"Interest on delayed payment run","owner":"","due":"","status":"Done","createdBy":"P. Iyer","createdOn":"2026-11-21","changedOn":"2026-11-27"},
  {"task":"GSTR-1 data freeze","owner":"","due":"","status":"Open","createdBy":"T. Khanna","createdOn":"2026-09-02","changedOn":"2026-12-13"}
]
