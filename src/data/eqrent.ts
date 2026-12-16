// Entity: Equipment renting orders — SD03 - Service Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface EquipmentRental {
  order: string
  customer: string
  equipment: string
  from: string
  to: string
  ratePerDay: number
  days: number
  amount: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const eqrentMeta: EntityMeta = {"key":"eqrent","file":"eqrent","type":"EquipmentRental","title":"Equipment renting orders","module":"SD","area":"SD03 - Service Sales","idField":"order","master":false,"report":false,"transactional":true,"origins":["SD03C01-01","SD03C01-02","SD03C01-03"],"fields":[{"name":"order","label":"Order","kind":"id","prefix":"ER"},{"name":"customer","label":"Customer","kind":"text"},{"name":"equipment","label":"Equipment","kind":"ref","ref":"eq"},{"name":"from","label":"From","kind":"date"},{"name":"to","label":"To","kind":"date"},{"name":"ratePerDay","label":"Rate per day ₹","kind":"money"},{"name":"days","label":"Days","kind":"qty"},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Open","Invoiced"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const eqrentSpec: EntitySpec = {"order":{"label":"Order","required":true},"customer":{"label":"Customer"},"equipment":{"label":"Equipment"},"from":{"label":"From","type":"date"},"to":{"label":"To","type":"date"},"ratePerDay":{"label":"Rate per day ₹","type":"money","min":0},"days":{"label":"Days","type":"number","min":0},"amount":{"label":"Amount ₹","type":"money","min":0},"status":{"label":"Status","enum":["Open","Invoiced"]}}

export const eqrentRules: RuleSpec[] = [{"origin":"SD03C01-01","id":"EQRENT-NUM","cls":"numbering","kind":"numbering","title":"Auto number Order","logic":"Next number = highest ER… + 1, gap-free","field":"order","prefix":"ER","start":200},{"origin":"SD03C01-01","id":"EQRENT-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"SD03C01-01","id":"EQRENT-DATES","cls":"field validation","kind":"guard","on":"save","check":"dateOrder","field":"from","other":"to","title":"To not before From","logic":"To ≥ From"},{"origin":"SD03C01-01","id":"EQRENT-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Open","Invoiced"],"title":"Status flow","logic":"Open → Invoiced"},{"origin":"SD03C01-01","id":"EQRENT-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"SD03C01-01","id":"EQRENT-CALC","cls":"computed / derived","kind":"compute","target":"amount","expr":{"op":"mul","args":["ratePerDay","days"]},"title":"Amount ₹ calculated","logic":"Recalculated on every save"},{"origin":"SD03C01-01","id":"EQRENT-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"SD03C01-01","id":"EQRENT-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Equipment"},{"origin":"SD03C01-01","id":"EQRENT-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"SD03C01-01","id":"EQRENT-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"SD03C01-01","id":"EQRENT-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Infra Billing"},{"origin":"SD03C01-01","id":"EQRENT-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"SD03C01-01","id":"EQRENT-REF-equipment","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"equipment","ref":"eq","title":"Equipment must exist","logic":"Equipment must exist in Equipment; referenced records cannot be deleted"},{"origin":"SD03C01-01","id":"EQRENT-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["order"],"title":"Unique Order","logic":"Duplicate keys are rejected"}]

export const eqrentRows: EquipmentRental[] = [
  {"order":"ER201","customer":"General","equipment":"","from":"2026-10-24","to":"2026-10-24","ratePerDay":24970,"days":31,"amount":0,"status":"Invoiced","createdBy":"D. Chauhan","createdOn":"2026-12-07","changedOn":"2026-12-14"},
  {"order":"ER202","customer":"Standard","equipment":"","from":"2026-11-07","to":"2027-01-10","ratePerDay":31795,"days":40,"amount":0,"status":"Open","createdBy":"K. Rastogi","createdOn":"2026-09-20","changedOn":"2026-12-06"},
  {"order":"ER203","customer":"Regular","equipment":"","from":"2026-11-29","to":"2026-10-29","ratePerDay":17035,"days":59,"amount":0,"status":"Open","createdBy":"V. Mehrotra","createdOn":"2026-11-02","changedOn":"2026-12-03"},
  {"order":"ER204","customer":"Standard","equipment":"","from":"2027-01-12","to":"2026-10-31","ratePerDay":39052,"days":46,"amount":0,"status":"Invoiced","createdBy":"S. Srivastava","createdOn":"2026-08-08","changedOn":"2026-11-19"},
  {"order":"ER205","customer":"Standard","equipment":"","from":"2026-11-27","to":"2026-10-19","ratePerDay":10625,"days":56,"amount":0,"status":"Open","createdBy":"K. Rastogi","createdOn":"2026-10-28","changedOn":"2026-12-08"},
  {"order":"ER206","customer":"Standard","equipment":"","from":"2026-11-08","to":"2026-11-24","ratePerDay":40514,"days":46,"amount":0,"status":"Open","createdBy":"H. Saxena","createdOn":"2026-11-28","changedOn":"2026-12-09"},
  {"order":"ER207","customer":"Regular","equipment":"","from":"2026-12-30","to":"2027-01-04","ratePerDay":41206,"days":10,"amount":0,"status":"Open","createdBy":"T. Khanna","createdOn":"2026-09-24","changedOn":"2026-12-11"},
  {"order":"ER208","customer":"General","equipment":"","from":"2026-11-25","to":"2026-11-28","ratePerDay":23188,"days":58,"amount":0,"status":"Open","createdBy":"S. Srivastava","createdOn":"2026-10-29","changedOn":"2026-11-25"}
]
