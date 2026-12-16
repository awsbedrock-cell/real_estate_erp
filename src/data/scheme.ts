// Entity: Schemes and gifts — SD01 - Unit Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Scheme {
  scheme: string
  project: string
  type: string
  description: string
  value: number
  validTo: string
  maxUnits: number
  used: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const schemeMeta: EntityMeta = {"key":"scheme","file":"scheme","type":"Scheme","title":"Schemes and gifts","module":"SD","area":"SD01 - Unit Sales","idField":"scheme","master":true,"report":false,"transactional":false,"origins":["FI03C01-01","SD01A08-01","SD01A09-01","SD01B01-01","SD01B01-08","SD01B01-09","SD01B01-26","CR01J01-01","CR01K01-01"],"fields":[{"name":"scheme","label":"Scheme","kind":"text"},{"name":"project","label":"Project","kind":"plant"},{"name":"type","label":"Type","kind":"pick","options":["Price discount","Gift","Waiver","Payment plan benefit"]},{"name":"description","label":"Description","kind":"text"},{"name":"value","label":"Value ₹","kind":"money"},{"name":"validTo","label":"Valid to","kind":"date"},{"name":"maxUnits","label":"Max units","kind":"qty"},{"name":"used","label":"Used","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Active","Expired"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const schemeSpec: EntitySpec = {"scheme":{"label":"Scheme","required":true},"project":{"label":"Project","required":true},"type":{"label":"Type","enum":["Price discount","Gift","Waiver","Payment plan benefit"]},"description":{"label":"Description"},"value":{"label":"Value ₹","type":"money","min":0},"validTo":{"label":"Valid to","type":"date"},"maxUnits":{"label":"Max units","type":"number","min":0},"used":{"label":"Used","type":"number","min":0},"status":{"label":"Status","enum":["Active","Expired"]}}

export const schemeRules: RuleSpec[] = [{"origin":"FI03C01-01","id":"SCHEME-KEY","cls":"numbering","kind":"unique","title":"Scheme is the key","logic":"Entered by user, must be unique","fields":["scheme"]},{"origin":"FI03C01-01","id":"SCHEME-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI03C01-01","id":"SCHEME-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active","Expired"],"title":"Status flow","logic":"Active → Expired"},{"origin":"FI03C01-01","id":"SCHEME-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI03C01-01","id":"SCHEME-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"FI03C01-01","id":"SCHEME-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Bookings (sales orders)"},{"origin":"FI03C01-01","id":"SCHEME-DUE-validTo","cls":"time-based jobs","kind":"flag","check":"overdue","field":"validTo","title":"Valid to passed","logic":"Open record with Valid to before today is flagged (nightly job)"},{"origin":"FI03C01-01","id":"SCHEME-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Collections, Sales Admin, Sales Manager, System"},{"origin":"FI03C01-01","id":"SCHEME-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI03C01-01","id":"SCHEME-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["scheme"],"title":"Unique Scheme","logic":"Duplicate keys are rejected"}]

export const schemeRows: Scheme[] = [
  {"scheme":"FESTIVE-26","project":"1101","type":"Price discount","description":"₹250 / sq.ft. off on BSP till 31 Dec","value":250,"validTo":"2026-12-31","maxUnits":30,"used":9,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-09-22","changedOn":"2026-11-16"},
  {"scheme":"MODULAR-KIT","project":"1101","type":"Gift","description":"Modular kitchen by Häfele-grade vendor","value":450000,"validTo":"2027-03-31","maxUnits":25,"used":14,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-11-10","changedOn":"2026-11-17"},
  {"scheme":"CLUB-WAIVE","project":"1101","type":"Waiver","description":"Club membership waived","value":350000,"validTo":"2026-10-31","maxUnits":20,"used":0,"status":"Expired","createdBy":"S. Srivastava","createdOn":"2026-11-20","changedOn":"2026-12-04"},
  {"scheme":"VILLA-EARLY","project":"1102","type":"Price discount","description":"₹300 / sq.ft. early bird","value":300,"validTo":"2026-06-30","maxUnits":15,"used":0,"status":"Expired","createdBy":"J. Bajpai","createdOn":"2026-11-17","changedOn":"2026-12-08"}
]
