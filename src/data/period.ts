// Entity: Posting periods — ADM02 - Configuration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PostingPeriod {
  period: string
  fiscalYear: string
  fiOpen: string
  mmOpen: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const periodMeta: EntityMeta = {"key":"period","file":"period","type":"PostingPeriod","title":"Posting periods","module":"ADM","area":"ADM02 - Configuration","idField":"period","master":true,"report":true,"transactional":false,"origins":["FI09A06-01"],"fields":[{"name":"period","label":"Period","kind":"pick","options":["Apr-26","May-26","Jun-26","Jul-26","Aug-26","Sep-26","Oct-26","Nov-26","Dec-26"]},{"name":"fiscalYear","label":"Fiscal year","kind":"pick","options":["2026-27"]},{"name":"fiOpen","label":"FI open","kind":"st","options":["Open","Closed"]},{"name":"mmOpen","label":"MM open","kind":"st","options":["Open","Closed"]},{"name":"status","label":"Status","kind":"st","options":["Open","Closed"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const periodSpec: EntitySpec = {"period":{"label":"Period","required":true,"enum":["Apr-26","May-26","Jun-26","Jul-26","Aug-26","Sep-26","Oct-26","Nov-26","Dec-26"]},"fiscalYear":{"label":"Fiscal year","enum":["2026-27"]},"fiOpen":{"label":"FI open","enum":["Open","Closed"]},"mmOpen":{"label":"MM open","enum":["Open","Closed"]},"status":{"label":"Status","enum":["Open","Closed"]}}

export const periodRules: RuleSpec[] = [{"origin":"FI09A06-01","id":"R-FI-16","cls":"time-based jobs","kind":"policy","title":"Posting period open","logic":"No posting into a closed period."},{"origin":"FI09A06-01","id":"PERIOD-KEY","cls":"numbering","kind":"unique","title":"Period is the key","logic":"Entered by user, must be unique","fields":["period"]},{"origin":"FI09A06-01","id":"PERIOD-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI09A06-01","id":"PERIOD-FLOW","cls":"status flow","kind":"flow","field":"fiOpen","states":["Open","Closed"],"title":"Status flow","logic":"Open → Closed"},{"origin":"FI09A06-01","id":"PERIOD-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI09A06-01","id":"PERIOD-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: General Ledger"},{"origin":"FI09A06-01","id":"PERIOD-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI09A06-01","id":"PERIOD-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["period"],"title":"Unique Period","logic":"Duplicate keys are rejected"}]

export const periodRows: PostingPeriod[] = [
  {"period":"Apr-26","fiscalYear":"","fiOpen":"Closed","mmOpen":"Closed","status":"Closed","createdBy":"V. Mehrotra","createdOn":"2026-07-20","changedOn":"2026-11-21"},
  {"period":"May-26","fiscalYear":"","fiOpen":"Closed","mmOpen":"Closed","status":"Closed","createdBy":"P. Iyer","createdOn":"2026-10-19","changedOn":"2026-11-26"},
  {"period":"Jun-26","fiscalYear":"","fiOpen":"Closed","mmOpen":"Closed","status":"Closed","createdBy":"T. Khanna","createdOn":"2026-09-15","changedOn":"2026-12-13"},
  {"period":"Jul-26","fiscalYear":"","fiOpen":"Closed","mmOpen":"Closed","status":"Closed","createdBy":"R. Malhotra","createdOn":"2026-09-23","changedOn":"2026-12-14"},
  {"period":"Aug-26","fiscalYear":"","fiOpen":"Closed","mmOpen":"Closed","status":"Closed","createdBy":"N. Agarwal","createdOn":"2026-07-31","changedOn":"2026-11-21"},
  {"period":"Sep-26","fiscalYear":"","fiOpen":"Closed","mmOpen":"Closed","status":"Closed","createdBy":"R. Malhotra","createdOn":"2026-11-09","changedOn":"2026-12-04"},
  {"period":"Oct-26","fiscalYear":"","fiOpen":"Closed","mmOpen":"Closed","status":"Closed","createdBy":"S. Srivastava","createdOn":"2026-10-06","changedOn":"2026-11-22"},
  {"period":"Nov-26","fiscalYear":"","fiOpen":"Open","mmOpen":"Open","status":"Open","createdBy":"T. Khanna","createdOn":"2026-07-29","changedOn":"2026-11-21"},
  {"period":"Dec-26","fiscalYear":"","fiOpen":"Open","mmOpen":"Open","status":"Open","createdBy":"S. Srivastava","createdOn":"2026-09-15","changedOn":"2026-11-24"}
]
