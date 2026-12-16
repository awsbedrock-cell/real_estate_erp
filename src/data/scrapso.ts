// Entity: Scrap and material sales — SD02 - Material Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface MaterialSale {
  order: string
  buyer: string
  material: string
  qty: number
  rate: number
  tcs: number
  deliveryChallan: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const scrapsoMeta: EntityMeta = {"key":"scrapso","file":"scrapso","type":"MaterialSale","title":"Scrap and material sales","module":"SD","area":"SD02 - Material Sales","idField":"order","master":false,"report":false,"transactional":true,"origins":["FI03A03-01","FI03A07-01","SD02B01-01","SD02B01-02","SD02B01-03","SD02C01-01","SD02C01-02","SD02C01-03","SD02D01-01","SD02D01-02","SD02D01-03","SD02D02-01","SD02D02-02","SD02D02-03","SD02E01-01","SD02E01-02","SD02E01-03","SD02F01-01","SD02F01-02","SD02F01-03"],"fields":[{"name":"order","label":"Order","kind":"id","prefix":"SSO"},{"name":"buyer","label":"Buyer","kind":"text"},{"name":"material","label":"Material","kind":"pick","options":["MS scrap","Cement bags","Shuttering ply","Cable offcuts"]},{"name":"qty","label":"Qty","kind":"qty"},{"name":"rate","label":"Rate ₹","kind":"money"},{"name":"tcs","label":"TCS %","kind":"pct"},{"name":"deliveryChallan","label":"Delivery challan","kind":"text"},{"name":"status","label":"Status","kind":"st","options":["Open","Delivered","Invoiced"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const scrapsoSpec: EntitySpec = {"order":{"label":"Order","required":true},"buyer":{"label":"Buyer"},"material":{"label":"Material","enum":["MS scrap","Cement bags","Shuttering ply","Cable offcuts"]},"qty":{"label":"Qty","type":"number","min":0},"rate":{"label":"Rate ₹","type":"money","min":0},"tcs":{"label":"TCS %","type":"number","min":0,"max":100},"deliveryChallan":{"label":"Delivery challan"},"status":{"label":"Status","enum":["Open","Delivered","Invoiced"]}}

export const scrapsoRules: RuleSpec[] = [{"origin":"FI03A03-01","id":"SCRAPSO-NUM","cls":"numbering","kind":"numbering","title":"Auto number Order","logic":"Next number = highest SSO… + 1, gap-free","field":"order","prefix":"SSO","start":300},{"origin":"FI03A03-01","id":"SCRAPSO-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI03A03-01","id":"SCRAPSO-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Open","Delivered","Invoiced"],"title":"Status flow","logic":"Open → Delivered → Invoiced"},{"origin":"FI03A03-01","id":"SCRAPSO-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI03A03-01","id":"SCRAPSO-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI03A03-01","id":"SCRAPSO-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI03A03-01","id":"SCRAPSO-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI03A03-01","id":"SCRAPSO-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Accounts Receivable, Site Stores"},{"origin":"FI03A03-01","id":"SCRAPSO-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI03A03-01","id":"SCRAPSO-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["order"],"title":"Unique Order","logic":"Duplicate keys are rejected"}]

export const scrapsoRows: MaterialSale[] = [
  {"order":"SSO301","buyer":"Standard","material":"Shuttering ply","qty":15,"rate":20906,"tcs":1,"deliveryChallan":"Regular","status":"Open","createdBy":"J. Bajpai","createdOn":"2026-12-07","changedOn":"2026-12-09"},
  {"order":"SSO302","buyer":"General","material":"Shuttering ply","qty":14,"rate":2835,"tcs":1,"deliveryChallan":"Regular","status":"Open","createdBy":"V. Mehrotra","createdOn":"2026-08-17","changedOn":"2026-12-07"},
  {"order":"SSO303","buyer":"Standard","material":"Cement bags","qty":8,"rate":8689,"tcs":1,"deliveryChallan":"General","status":"Open","createdBy":"A. Kapoor","createdOn":"2026-12-04","changedOn":"2026-11-25"},
  {"order":"SSO304","buyer":"Standard","material":"Cable offcuts","qty":29,"rate":19394,"tcs":1,"deliveryChallan":"Standard","status":"Open","createdBy":"A. Kapoor","createdOn":"2026-09-18","changedOn":"2026-12-14"},
  {"order":"SSO305","buyer":"General","material":"Cement bags","qty":8,"rate":13656,"tcs":1,"deliveryChallan":"General","status":"Open","createdBy":"T. Khanna","createdOn":"2026-10-02","changedOn":"2026-12-09"},
  {"order":"SSO306","buyer":"Standard","material":"Shuttering ply","qty":40,"rate":20796,"tcs":1,"deliveryChallan":"Regular","status":"Open","createdBy":"K. Rastogi","createdOn":"2026-08-02","changedOn":"2026-12-11"},
  {"order":"SSO307","buyer":"General","material":"Cable offcuts","qty":14,"rate":24353,"tcs":1,"deliveryChallan":"General","status":"Open","createdBy":"S. Srivastava","createdOn":"2026-09-09","changedOn":"2026-12-05"},
  {"order":"SSO308","buyer":"General","material":"Shuttering ply","qty":5,"rate":27715,"tcs":1,"deliveryChallan":"Standard","status":"Open","createdBy":"V. Mehrotra","createdOn":"2026-11-17","changedOn":"2026-11-19"},
  {"order":"SSO309","buyer":"Regular","material":"Cement bags","qty":7,"rate":9932,"tcs":1,"deliveryChallan":"Standard","status":"Open","createdBy":"N. Agarwal","createdOn":"2026-12-08","changedOn":"2026-12-08"},
  {"order":"SSO310","buyer":"Regular","material":"Shuttering ply","qty":17,"rate":21739,"tcs":1,"deliveryChallan":"General","status":"Open","createdBy":"P. Iyer","createdOn":"2026-07-24","changedOn":"2026-11-18"}
]
