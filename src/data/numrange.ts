// Entity: Number ranges — ADM02 - Configuration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface NumberRange {
  object: string
  prefix: string
  from: number
  current: number
  fiscalYear: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const numrangeMeta: EntityMeta = {"key":"numrange","file":"numrange","type":"NumberRange","title":"Number ranges","module":"ADM","area":"ADM02 - Configuration","idField":"object","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"object","label":"Object","kind":"pick","options":["Booking (sales order)","Milestone invoice","Receipt","Credit note","Lead","Purchase order","GRN","Lease contract","RA bill","Journal voucher"]},{"name":"prefix","label":"Prefix","kind":"text"},{"name":"from","label":"From","kind":"qty"},{"name":"current","label":"Current","kind":"qty"},{"name":"fiscalYear","label":"Fiscal year","kind":"pick","options":["2026-27"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const numrangeSpec: EntitySpec = {"object":{"label":"Object","required":true,"enum":["Booking (sales order)","Milestone invoice","Receipt","Credit note","Lead","Purchase order","GRN","Lease contract","RA bill","Journal voucher"]},"prefix":{"label":"Prefix"},"from":{"label":"From","type":"number","min":0},"current":{"label":"Current","type":"number","min":0},"fiscalYear":{"label":"Fiscal year","enum":["2026-27"]},"status":{"label":"Status","enum":["Active"]}}

export const numrangeRules: RuleSpec[] = [{"origin":"","id":"NUMRANGE-KEY","cls":"numbering","kind":"unique","title":"Object is the key","logic":"Entered by user, must be unique","fields":["object"]},{"origin":"","id":"NUMRANGE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"NUMRANGE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"NUMRANGE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"NUMRANGE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Superadmin only"},{"origin":"","id":"NUMRANGE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"NUMRANGE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["object"],"title":"Unique Object","logic":"Duplicate keys are rejected"}]

export const numrangeRows: NumberRange[] = [
  {"object":"Booking (sales order)","prefix":"SO","from":100000,"current":167665,"fiscalYear":"2026-27","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-31","changedOn":"2026-12-07"},
  {"object":"Milestone invoice","prefix":"INV","from":100000,"current":179382,"fiscalYear":"2026-27","status":"Active","createdBy":"T. Khanna","createdOn":"2026-08-02","changedOn":"2026-12-03"},
  {"object":"Receipt","prefix":"RCT","from":100000,"current":169603,"fiscalYear":"2026-27","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-11-08","changedOn":"2026-12-12"},
  {"object":"Credit note","prefix":"CN","from":100000,"current":114233,"fiscalYear":"2026-27","status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-05","changedOn":"2026-12-09"},
  {"object":"Lead","prefix":"LD","from":100000,"current":174173,"fiscalYear":"2026-27","status":"Active","createdBy":"K. Rastogi","createdOn":"2026-10-19","changedOn":"2026-11-29"},
  {"object":"Purchase order","prefix":"PO","from":100000,"current":172425,"fiscalYear":"2026-27","status":"Active","createdBy":"H. Saxena","createdOn":"2026-11-29","changedOn":"2026-12-07"},
  {"object":"GRN","prefix":"GRN","from":100000,"current":170344,"fiscalYear":"2026-27","status":"Active","createdBy":"H. Saxena","createdOn":"2026-08-04","changedOn":"2026-11-19"},
  {"object":"Lease contract","prefix":"LC","from":100000,"current":100646,"fiscalYear":"2026-27","status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-09-07","changedOn":"2026-12-13"},
  {"object":"RA bill","prefix":"RA","from":100000,"current":171544,"fiscalYear":"2026-27","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-09-07","changedOn":"2026-11-18"},
  {"object":"Journal voucher","prefix":"JV","from":100000,"current":101148,"fiscalYear":"2026-27","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-10-06","changedOn":"2026-11-22"}
]
