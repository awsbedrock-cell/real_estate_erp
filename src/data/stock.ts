// Entity: Site stock — MM03 - Inventory Management. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface StockItem {
  material: string
  project: string
  unrestricted: number
  quality: number
  blocked: number
  value: number
  lastMovement: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const stockMeta: EntityMeta = {"key":"stock","file":"stock","type":"StockItem","title":"Site stock","module":"MM","area":"MM03 - Inventory Management","idField":"material","master":false,"report":true,"transactional":false,"origins":[],"fields":[{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"project","label":"Project","kind":"plant"},{"name":"unrestricted","label":"Unrestricted","kind":"qty"},{"name":"quality","label":"Quality","kind":"qty"},{"name":"blocked","label":"Blocked","kind":"qty"},{"name":"value","label":"Value ₹","kind":"money"},{"name":"lastMovement","label":"Last movement","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const stockSpec: EntitySpec = {"material":{"label":"Material","required":true},"project":{"label":"Project","required":true},"unrestricted":{"label":"Unrestricted","type":"number","min":0},"quality":{"label":"Quality","type":"number","min":0},"blocked":{"label":"Blocked","type":"number","min":0},"value":{"label":"Value ₹","type":"money","min":0},"lastMovement":{"label":"Last movement","type":"date"},"status":{"label":"Status","enum":["Active"]}}

export const stockRules: RuleSpec[] = [{"origin":"","id":"STOCK-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"STOCK-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"STOCK-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"STOCK-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"","id":"STOCK-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"","id":"STOCK-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"","id":"STOCK-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"","id":"STOCK-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Superadmin only"},{"origin":"","id":"STOCK-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"STOCK-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"}]

export const stockRows: StockItem[] = [
  {"material":"CEM-OPC53","project":"1101","unrestricted":244,"quality":0,"blocked":0,"value":89060,"lastMovement":"2026-12-08","status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-18","changedOn":"2026-12-05"},
  {"material":"STL-TMT16","project":"1101","unrestricted":164,"quality":0,"blocked":0,"value":10086000,"lastMovement":"2026-12-08","status":"Active","createdBy":"H. Saxena","createdOn":"2026-12-06","changedOn":"2026-11-26"},
  {"material":"STL-TMT25","project":"1101","unrestricted":378,"quality":83,"blocked":0,"value":22982400,"lastMovement":"2026-11-24","status":"Active","createdBy":"M. Tandon","createdOn":"2026-11-19","changedOn":"2026-11-17"},
  {"material":"RMC-M40","project":"1101","unrestricted":343,"quality":0,"blocked":0,"value":2212350,"lastMovement":"2026-11-27","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-09-12","changedOn":"2026-12-11"},
  {"material":"AAC-200","project":"1101","unrestricted":127,"quality":0,"blocked":0,"value":495300,"lastMovement":"2026-11-23","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-08-26","changedOn":"2026-12-11"},
  {"material":"TIL-ITAL","project":"1101","unrestricted":125,"quality":0,"blocked":0,"value":1225000,"lastMovement":"2026-12-04","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-10-18","changedOn":"2026-12-14"},
  {"material":"ELE-CBL4","project":"1101","unrestricted":389,"quality":0,"blocked":0,"value":31898,"lastMovement":"2026-11-27","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-04","changedOn":"2026-11-24"},
  {"material":"PLB-CPVC","project":"1101","unrestricted":597,"quality":821,"blocked":0,"value":125370,"lastMovement":"2026-12-01","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-09-29","changedOn":"2026-11-18"},
  {"material":"HVAC-VRF","project":"1101","unrestricted":21,"quality":0,"blocked":0,"value":12852000,"lastMovement":"2026-11-30","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-11-20","changedOn":"2026-12-14"},
  {"material":"LFT-MRL","project":"1101","unrestricted":427,"quality":0,"blocked":0,"value":1473150000,"lastMovement":"2026-11-28","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-10-12","changedOn":"2026-12-10"},
  {"material":"FIR-SPR","project":"1101","unrestricted":373,"quality":0,"blocked":0,"value":126820,"lastMovement":"2026-12-03","status":"Active","createdBy":"M. Tandon","createdOn":"2026-10-20","changedOn":"2026-11-18"},
  {"material":"BIT-VG30","project":"1301","unrestricted":538,"quality":0,"blocked":20,"value":25931600,"lastMovement":"2026-12-11","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-08-20","changedOn":"2026-12-11"},
  {"material":"AGG-20","project":"1301","unrestricted":30,"quality":0,"blocked":0,"value":43500,"lastMovement":"2026-12-06","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-08-14","changedOn":"2026-12-08"}
]
