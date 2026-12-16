// Entity: GL accounts — FI01 - Accounting Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface GlAccount {
  glAccount: string
  description: string
  group: string
  reconAccount: string
  openItemManaged: string
  blocked: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const glMeta: EntityMeta = {"key":"gl","file":"gl","type":"GlAccount","title":"GL accounts","module":"FI","area":"FI01 - Accounting Master Data","idField":"glAccount","master":true,"report":false,"transactional":false,"origins":["FI01A01-01","FI01A01-02","FI01A01-03","FI01A01-04","FI01A01-05","FI01A01-06","FI01A07-01","FI01A07-02","FI01A07-03","FI01A07-04","FI01A07-05","FI10C01-01"],"fields":[{"name":"glAccount","label":"GL account","kind":"text"},{"name":"description","label":"Description","kind":"text"},{"name":"group","label":"Group","kind":"pick","options":["Asset","Liability","Income","Expense","Equity"]},{"name":"reconAccount","label":"Recon account","kind":"pick","options":["—","Customer","Vendor","Asset"]},{"name":"openItemManaged","label":"Open item managed","kind":"bool","options":["Yes","No"]},{"name":"blocked","label":"Blocked","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const glSpec: EntitySpec = {"glAccount":{"label":"GL account","required":true},"description":{"label":"Description","required":true},"group":{"label":"Group","enum":["Asset","Liability","Income","Expense","Equity"]},"reconAccount":{"label":"Recon account","enum":["—","Customer","Vendor","Asset"]},"openItemManaged":{"label":"Open item managed","enum":["Yes","No"]},"blocked":{"label":"Blocked","enum":["Yes","No"]},"status":{"label":"Status","enum":["Active"]}}

export const glRules: RuleSpec[] = [{"origin":"FI01A01-01","id":"GL-KEY","cls":"numbering","kind":"unique","title":"GL account is the key","logic":"Entered by user, must be unique","fields":["glAccount"]},{"origin":"FI01A01-01","id":"GL-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI01A01-01","id":"GL-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI01A01-01","id":"GL-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI01A01-01","id":"GL-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Finance Head, System"},{"origin":"FI01A01-01","id":"GL-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI01A01-01","id":"GL-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["glAccount"],"title":"Unique GL account","logic":"Duplicate keys are rejected"}]

export const glRows: GlAccount[] = [
  {"glAccount":"130100","description":"Land — stock in trade","group":"Asset","reconAccount":"Asset","openItemManaged":"No","blocked":"Yes","status":"Active","createdBy":"K. Rastogi","createdOn":"2026-12-08","changedOn":"2026-12-16"},
  {"glAccount":"130200","description":"Construction WIP","group":"Expense","reconAccount":"Customer","openItemManaged":"No","blocked":"Yes","status":"Active","createdBy":"M. Tandon","createdOn":"2026-11-08","changedOn":"2026-12-16"},
  {"glAccount":"220100","description":"Customer advances (booking)","group":"Asset","reconAccount":"Customer","openItemManaged":"No","blocked":"No","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-10-30","changedOn":"2026-11-22"},
  {"glAccount":"220200","description":"Customer advances — RERA escrow","group":"Income","reconAccount":"Customer","openItemManaged":"Yes","blocked":"Yes","status":"Active","createdBy":"K. Rastogi","createdOn":"2026-12-05","changedOn":"2026-12-03"},
  {"glAccount":"140100","description":"TDS receivable 194IA","group":"Expense","reconAccount":"Vendor","openItemManaged":"Yes","blocked":"Yes","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-09-23","changedOn":"2026-12-11"},
  {"glAccount":"410100","description":"Revenue — unit sales (POC)","group":"Asset","reconAccount":"Asset","openItemManaged":"No","blocked":"No","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-11-10","changedOn":"2026-11-19"},
  {"glAccount":"410200","description":"Rent income","group":"Equity","reconAccount":"Customer","openItemManaged":"Yes","blocked":"No","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-07-29","changedOn":"2026-12-15"},
  {"glAccount":"410300","description":"Interest on delayed payment","group":"Liability","reconAccount":"Customer","openItemManaged":"Yes","blocked":"No","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-02","changedOn":"2026-12-15"},
  {"glAccount":"510100","description":"Cost of construction","group":"Liability","reconAccount":"—","openItemManaged":"Yes","blocked":"No","status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-15","changedOn":"2026-12-06"},
  {"glAccount":"210100","description":"Vendor — retention payable","group":"Liability","reconAccount":"—","openItemManaged":"No","blocked":"Yes","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-10-16","changedOn":"2026-12-11"},
  {"glAccount":"210200","description":"Vendor — mobilisation advance","group":"Expense","reconAccount":"—","openItemManaged":"Yes","blocked":"No","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-12-03","changedOn":"2026-12-07"},
  {"glAccount":"230100","description":"GST output CGST","group":"Expense","reconAccount":"Customer","openItemManaged":"No","blocked":"Yes","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-12-05","changedOn":"2026-12-04"},
  {"glAccount":"230200","description":"GST output SGST","group":"Income","reconAccount":"Asset","openItemManaged":"Yes","blocked":"No","status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-18","changedOn":"2026-12-14"},
  {"glAccount":"120100","description":"Land advance to sellers","group":"Equity","reconAccount":"—","openItemManaged":"No","blocked":"Yes","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-07-29","changedOn":"2026-12-07"}
]
