// Entity: Material master — MM01 - Material Master. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Material {
  material: string
  description: string
  type: string
  category: string
  uom: string
  project: string
  profitCentre: string
  stdPrice: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const matMeta: EntityMeta = {"key":"mat","file":"mat","type":"Material","title":"Material master","module":"MM","area":"MM01 - Material Master","idField":"material","master":true,"report":false,"transactional":false,"origins":["SD02A02-01","SD02A02-02","SD02A02-03","SD02A02-04","MM01A01-01","MM01A01-02"],"fields":[{"name":"material","label":"Material","kind":"text"},{"name":"description","label":"Description","kind":"text"},{"name":"type","label":"Type","kind":"pick","options":["Construction material","BOQ item (ZINF)","Service","Spares"]},{"name":"category","label":"Category","kind":"pick","options":["A (general)","B (department)"]},{"name":"uom","label":"UoM","kind":"pick","options":["MT","Bag","cu.m","nos","rm","sq.m"]},{"name":"project","label":"Project","kind":"plant"},{"name":"profitCentre","label":"Profit centre","kind":"text"},{"name":"stdPrice","label":"Std price ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const matSpec: EntitySpec = {"material":{"label":"Material","required":true},"description":{"label":"Description","required":true},"type":{"label":"Type","enum":["Construction material","BOQ item (ZINF)","Service","Spares"]},"category":{"label":"Category","enum":["A (general)","B (department)"]},"uom":{"label":"UoM","enum":["MT","Bag","cu.m","nos","rm","sq.m"]},"project":{"label":"Project"},"profitCentre":{"label":"Profit centre"},"stdPrice":{"label":"Std price ₹","type":"money","min":0},"status":{"label":"Status","enum":["Active"]}}

export const matRules: RuleSpec[] = [{"origin":"SD02A02-01","id":"MAT-KEY","cls":"numbering","kind":"unique","title":"Material is the key","logic":"Entered by user, must be unique","fields":["material"]},{"origin":"SD02A02-01","id":"MAT-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"SD02A02-01","id":"MAT-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"SD02A02-01","id":"MAT-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"SD02A02-01","id":"MAT-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Purchase requisitions, Purchase and work orders, Goods receipts (GRN), Site stock, Inspection lots (material approval)"},{"origin":"SD02A02-01","id":"MAT-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Site Stores, Master Data Team"},{"origin":"SD02A02-01","id":"MAT-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"SD02A02-01","id":"MAT-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["material"],"title":"Unique Material","logic":"Duplicate keys are rejected"}]

export const matRows: Material[] = [
  {"material":"CEM-OPC53","description":"Cement OPC 53 grade","type":"Construction material","category":"A (general)","uom":"Bag","project":"1101","profitCentre":"PC1101","stdPrice":365,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-08-31","changedOn":"2026-12-08"},
  {"material":"STL-TMT16","description":"TMT bar Fe550D 16 mm","type":"Construction material","category":"A (general)","uom":"MT","project":"1101","profitCentre":"PC1101","stdPrice":61500,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-26","changedOn":"2026-12-08"},
  {"material":"STL-TMT25","description":"TMT bar Fe550D 25 mm","type":"Construction material","category":"A (general)","uom":"MT","project":"1101","profitCentre":"PC1101","stdPrice":60800,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-11-28","changedOn":"2026-12-13"},
  {"material":"RMC-M40","description":"Ready-mix concrete M40","type":"Construction material","category":"A (general)","uom":"cu.m","project":"1101","profitCentre":"PC1101","stdPrice":6450,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-11-10","changedOn":"2026-11-29"},
  {"material":"AAC-200","description":"AAC blocks 200 mm","type":"Construction material","category":"A (general)","uom":"cu.m","project":"1101","profitCentre":"PC1101","stdPrice":3900,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-05","changedOn":"2026-11-23"},
  {"material":"TIL-ITAL","description":"Italian marble (Statuario)","type":"Construction material","category":"A (general)","uom":"sq.m","project":"1101","profitCentre":"PC1101","stdPrice":9800,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-11-16","changedOn":"2026-11-17"},
  {"material":"ELE-CBL4","description":"FR copper cable 4 sq.mm","type":"Construction material","category":"B (department)","uom":"rm","project":"1101","profitCentre":"PC1101","stdPrice":82,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-08-20","changedOn":"2026-11-19"},
  {"material":"PLB-CPVC","description":"CPVC pipe 25 mm","type":"Construction material","category":"B (department)","uom":"rm","project":"1101","profitCentre":"PC1101","stdPrice":210,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-07-25","changedOn":"2026-11-30"},
  {"material":"HVAC-VRF","description":"VRF outdoor unit 16 HP","type":"Construction material","category":"B (department)","uom":"nos","project":"1101","profitCentre":"PC1101","stdPrice":612000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-11-09","changedOn":"2026-12-05"},
  {"material":"LFT-MRL","description":"MRL passenger lift 13 pax","type":"Construction material","category":"B (department)","uom":"nos","project":"1101","profitCentre":"PC1101","stdPrice":3450000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-10-23","changedOn":"2026-11-21"},
  {"material":"FIR-SPR","description":"Sprinkler heads","type":"Construction material","category":"B (department)","uom":"nos","project":"1101","profitCentre":"PC1101","stdPrice":340,"status":"Active","createdBy":"A. Kapoor","createdOn":"2026-12-05","changedOn":"2026-12-12"},
  {"material":"SRV-CIVIL","description":"Civil works (labour + material)","type":"Service","category":"A (general)","uom":"sq.m","project":"1101","profitCentre":"PC1101","stdPrice":0,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-09-23","changedOn":"2026-12-04"},
  {"material":"SRV-SHUT","description":"Shuttering and formwork","type":"Service","category":"A (general)","uom":"sq.m","project":"1101","profitCentre":"PC1101","stdPrice":0,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-12-03","changedOn":"2026-11-29"},
  {"material":"BIT-VG30","description":"Bitumen VG-30","type":"Construction material","category":"A (general)","uom":"MT","project":"1301","profitCentre":"PC1301","stdPrice":48200,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-12-09","changedOn":"2026-12-08"},
  {"material":"AGG-20","description":"Aggregate 20 mm","type":"Construction material","category":"A (general)","uom":"cu.m","project":"1301","profitCentre":"PC1301","stdPrice":1450,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-08-22","changedOn":"2026-11-18"}
]
