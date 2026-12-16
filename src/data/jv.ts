// Entity: Journal vouchers — FI04 - General Ledger. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface JournalVoucher {
  jv: string
  date: string
  type: string
  amount: number
  parkedBy: string
  approvedBy: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const jvMeta: EntityMeta = {"key":"jv","file":"jv","type":"JournalVoucher","title":"Journal vouchers","module":"FI","area":"FI04 - General Ledger","idField":"jv","master":false,"report":false,"transactional":true,"origins":["FI02D06-01","FI03A06-01","FI04A01-01","FI04A02-01","FI04A03-01","FI04A04-01","FI04A05-01","FI04B01-01","FI04B02-01","FI04B03-01","FI04C01-01","FI04C02-01","FI04C03-01","FI04C04-01","FI04D01-01","FI04D02-01","FI04D03-01","FI04D04-01","FI04D05-01","FI04D06-01","FI04D07-01","FI04D08-01","FI04E01-01","FI04E02-01","FI04E03-01","FI04E04-01","FI05A01-01","FI05A01-02","FI05A01-03","FI05A01-04","FI05A03-01","FI05A03-02","FI08A01-01","FI08A02-01","FI08A03-01","FI10D07-01"],"fields":[{"name":"jv","label":"JV","kind":"id","prefix":"JV"},{"name":"date","label":"Date","kind":"date"},{"name":"type","label":"Type","kind":"pick","options":["Salary","Provision","Reclass","Interest","FD interest"]},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"parkedBy","label":"Parked by","kind":"person"},{"name":"approvedBy","label":"Approved by","kind":"person"},{"name":"status","label":"Status","kind":"st","options":["Parked","Posted"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const jvSpec: EntitySpec = {"jv":{"label":"JV","required":true},"date":{"label":"Date","type":"date"},"type":{"label":"Type","enum":["Salary","Provision","Reclass","Interest","FD interest"]},"amount":{"label":"Amount ₹","type":"money","min":0},"parkedBy":{"label":"Parked by"},"approvedBy":{"label":"Approved by"},"status":{"label":"Status","enum":["Parked","Posted"]}}

export const jvRules: RuleSpec[] = [{"origin":"FI02D06-01","id":"JV-NUM","cls":"numbering","kind":"numbering","title":"Auto number JV","logic":"Next number = highest JV… + 1, gap-free","field":"jv","prefix":"JV","start":1900000},{"origin":"FI02D06-01","id":"JV-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI02D06-01","id":"JV-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Parked","Posted"],"title":"Status flow","logic":"Parked → Posted"},{"origin":"FI02D06-01","id":"JV-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI02D06-01","id":"JV-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI02D06-01","id":"JV-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI02D06-01","id":"JV-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI02D06-01","id":"JV-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Treasury, Accounts Receivable, General Ledger, Finance Head"},{"origin":"FI02D06-01","id":"JV-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI02D06-01","id":"JV-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["jv"],"title":"Unique JV","logic":"Duplicate keys are rejected"}]

export const jvRows: JournalVoucher[] = [
  {"jv":"JV1900001","date":"2026-11-26","type":"Interest","amount":1220985,"parkedBy":"K. Rastogi","approvedBy":"N. Agarwal","status":"Parked","createdBy":"H. Saxena","createdOn":"2026-11-26","changedOn":"2026-11-26"},
  {"jv":"JV1900002","date":"2026-12-15","type":"FD interest","amount":3484602,"parkedBy":"S. Srivastava","approvedBy":"V. Mehrotra","status":"Parked","createdBy":"A. Kapoor","createdOn":"2026-12-15","changedOn":"2026-12-15"},
  {"jv":"JV1900003","date":"2026-12-14","type":"Provision","amount":442527,"parkedBy":"J. Bajpai","approvedBy":"D. Chauhan","status":"Parked","createdBy":"J. Bajpai","createdOn":"2026-12-14","changedOn":"2026-12-14"},
  {"jv":"JV1900004","date":"2026-11-25","type":"Salary","amount":1534618,"parkedBy":"P. Iyer","approvedBy":"M. Tandon","status":"Parked","createdBy":"A. Kapoor","createdOn":"2026-11-25","changedOn":"2026-11-27"},
  {"jv":"JV1900005","date":"2026-12-08","type":"Interest","amount":4367061,"parkedBy":"D. Chauhan","approvedBy":"P. Iyer","status":"Parked","createdBy":"T. Khanna","createdOn":"2026-12-08","changedOn":"2026-12-08"},
  {"jv":"JV1900006","date":"2026-12-01","type":"Interest","amount":1705662,"parkedBy":"D. Chauhan","approvedBy":"J. Bajpai","status":"Posted","createdBy":"N. Agarwal","createdOn":"2026-12-01","changedOn":"2026-12-01"},
  {"jv":"JV1900007","date":"2026-12-03","type":"Reclass","amount":4154652,"parkedBy":"S. Srivastava","approvedBy":"A. Kapoor","status":"Posted","createdBy":"K. Rastogi","createdOn":"2026-12-03","changedOn":"2026-12-03"},
  {"jv":"JV1900008","date":"2026-11-22","type":"Provision","amount":2749378,"parkedBy":"N. Agarwal","approvedBy":"J. Bajpai","status":"Parked","createdBy":"V. Mehrotra","createdOn":"2026-11-22","changedOn":"2026-11-22"},
  {"jv":"JV1900009","date":"2026-12-08","type":"Salary","amount":2190447,"parkedBy":"J. Bajpai","approvedBy":"K. Rastogi","status":"Posted","createdBy":"R. Malhotra","createdOn":"2026-12-08","changedOn":"2026-12-08"},
  {"jv":"JV1900010","date":"2026-11-26","type":"Interest","amount":375323,"parkedBy":"D. Chauhan","approvedBy":"D. Chauhan","status":"Parked","createdBy":"R. Malhotra","createdOn":"2026-11-26","changedOn":"2026-12-14"},
  {"jv":"JV1900011","date":"2026-11-30","type":"FD interest","amount":2422920,"parkedBy":"R. Malhotra","approvedBy":"V. Mehrotra","status":"Parked","createdBy":"V. Mehrotra","createdOn":"2026-11-30","changedOn":"2026-11-30"},
  {"jv":"JV1900012","date":"2026-12-03","type":"Interest","amount":1543818,"parkedBy":"P. Iyer","approvedBy":"R. Malhotra","status":"Posted","createdBy":"N. Agarwal","createdOn":"2026-12-03","changedOn":"2026-12-11"},
  {"jv":"JV1900013","date":"2026-11-21","type":"Salary","amount":1955905,"parkedBy":"K. Rastogi","approvedBy":"H. Saxena","status":"Parked","createdBy":"S. Srivastava","createdOn":"2026-11-21","changedOn":"2026-12-04"},
  {"jv":"JV1900014","date":"2026-12-12","type":"Provision","amount":2321837,"parkedBy":"R. Malhotra","approvedBy":"V. Mehrotra","status":"Posted","createdBy":"H. Saxena","createdOn":"2026-12-12","changedOn":"2026-12-12"},
  {"jv":"JV1900015","date":"2026-11-19","type":"Reclass","amount":3803654,"parkedBy":"P. Iyer","approvedBy":"S. Srivastava","status":"Parked","createdBy":"H. Saxena","createdOn":"2026-11-19","changedOn":"2026-12-09"},
  {"jv":"JV1900016","date":"2026-12-14","type":"FD interest","amount":2447901,"parkedBy":"T. Khanna","approvedBy":"K. Rastogi","status":"Posted","createdBy":"V. Mehrotra","createdOn":"2026-12-14","changedOn":"2026-12-14"}
]
