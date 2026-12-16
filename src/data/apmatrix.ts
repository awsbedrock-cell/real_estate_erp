// Entity: Approval matrix — ADM02 - Configuration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ApprovalRule {
  document: string
  level: string
  from: number
  to: number
  approverRole: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const apmatrixMeta: EntityMeta = {"key":"apmatrix","file":"apmatrix","type":"ApprovalRule","title":"Approval matrix","module":"ADM","area":"ADM02 - Configuration","idField":"document","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"document","label":"Document","kind":"pick","options":["Purchase requisition","Purchase order","Work order","Discount on unit price","Interest waiver","Unit cancellation","Dunning level 4","Supplementary budget","Payment run","Land advance","Credit note","Lease rent-free period"]},{"name":"level","label":"Level","kind":"pick","options":["L1","L2","L3"]},{"name":"from","label":"From ₹","kind":"money"},{"name":"to","label":"To ₹","kind":"money"},{"name":"approverRole","label":"Approver role","kind":"pick","options":["Project Manager","Sales Head","CFO","MD","Legal Head","Leasing Head","Sales Manager"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const apmatrixSpec: EntitySpec = {"document":{"label":"Document","required":true,"enum":["Purchase requisition","Purchase order","Work order","Discount on unit price","Interest waiver","Unit cancellation","Dunning level 4","Supplementary budget","Payment run","Land advance","Credit note","Lease rent-free period"]},"level":{"label":"Level","enum":["L1","L2","L3"]},"from":{"label":"From ₹","type":"money","min":0},"to":{"label":"To ₹","type":"money","min":0},"approverRole":{"label":"Approver role","enum":["Project Manager","Sales Head","CFO","MD","Legal Head","Leasing Head","Sales Manager"]},"status":{"label":"Status","enum":["Active"]}}

export const apmatrixRules: RuleSpec[] = [{"origin":"","id":"APMATRIX-KEY","cls":"numbering","kind":"unique","title":"Document is the key","logic":"Entered by user, must be unique","fields":["document"]},{"origin":"","id":"APMATRIX-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"APMATRIX-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"APMATRIX-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"APMATRIX-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Superadmin only"},{"origin":"","id":"APMATRIX-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"APMATRIX-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["document"],"title":"Unique Document","logic":"Duplicate keys are rejected"}]

export const apmatrixRows: ApprovalRule[] = [
  {"document":"Purchase order","level":"L1","from":0,"to":2500000,"approverRole":"Project Manager","status":"Active","createdBy":"H. Saxena","createdOn":"2026-10-15","changedOn":"2026-11-29"},
  {"document":"Purchase order","level":"L2","from":2500000,"to":20000000,"approverRole":"CFO","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-09-02","changedOn":"2026-12-05"},
  {"document":"Purchase order","level":"L3","from":20000000,"to":999999999,"approverRole":"MD","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-11-29","changedOn":"2026-12-02"},
  {"document":"Discount on unit price","level":"L1","from":0,"to":1,"approverRole":"Sales Manager","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-08-15","changedOn":"2026-12-04"},
  {"document":"Discount on unit price","level":"L2","from":1,"to":3,"approverRole":"Sales Head","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-23","changedOn":"2026-12-09"},
  {"document":"Discount on unit price","level":"L3","from":3,"to":100,"approverRole":"MD","status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-09-16","changedOn":"2026-11-24"},
  {"document":"Interest waiver","level":"L1","from":0,"to":100000,"approverRole":"Sales Head","status":"Active","createdBy":"K. Rastogi","createdOn":"2026-10-22","changedOn":"2026-11-22"},
  {"document":"Interest waiver","level":"L2","from":100000,"to":999999999,"approverRole":"CFO","status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-08-09","changedOn":"2026-12-08"},
  {"document":"Unit cancellation","level":"L1","from":0,"to":999999999,"approverRole":"Sales Head","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-11-21","changedOn":"2026-12-10"},
  {"document":"Dunning level 4","level":"L1","from":0,"to":999999999,"approverRole":"Sales Head","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-09-25","changedOn":"2026-11-18"},
  {"document":"Supplementary budget","level":"L1","from":0,"to":999999999,"approverRole":"CFO","status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-11-14","changedOn":"2026-12-14"},
  {"document":"Payment run","level":"L1","from":0,"to":5000000,"approverRole":"CFO","status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-03","changedOn":"2026-12-10"}
]
