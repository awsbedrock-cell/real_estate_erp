// Entity: Business entities — CM01 - Master Data management. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface BusinessEntity {
  businessEntity: string
  name: string
  companyCode: string
  project: string
  address: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const bizentMeta: EntityMeta = {"key":"bizent","file":"bizent","type":"BusinessEntity","title":"Business entities","module":"CLM","area":"CM01 - Master Data management","idField":"businessEntity","master":true,"report":false,"transactional":false,"origins":["CM01A01-01","CM01A01-02","CM01A01-03"],"fields":[{"name":"businessEntity","label":"Business entity","kind":"text"},{"name":"name","label":"Name","kind":"text"},{"name":"companyCode","label":"Company code","kind":"ref","ref":"adm_co"},{"name":"project","label":"Project","kind":"plant"},{"name":"address","label":"Address","kind":"text"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const bizentSpec: EntitySpec = {"businessEntity":{"label":"Business entity","required":true},"name":{"label":"Name","required":true},"companyCode":{"label":"Company code"},"project":{"label":"Project"},"address":{"label":"Address"},"status":{"label":"Status","enum":["Active"]}}

export const bizentRules: RuleSpec[] = [{"origin":"CM01A01-01","id":"BIZENT-KEY","cls":"numbering","kind":"unique","title":"Business entity is the key","logic":"Entered by user, must be unique","fields":["businessEntity"]},{"origin":"CM01A01-01","id":"BIZENT-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CM01A01-01","id":"BIZENT-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"CM01A01-01","id":"BIZENT-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CM01A01-01","id":"BIZENT-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Company codes"},{"origin":"CM01A01-01","id":"BIZENT-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Buildings"},{"origin":"CM01A01-01","id":"BIZENT-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Leasing Admin"},{"origin":"CM01A01-01","id":"BIZENT-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CM01A01-01","id":"BIZENT-REF-companyCode","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"companyCode","ref":"adm_co","title":"Company code must exist","logic":"Company code must exist in Company codes; referenced records cannot be deleted"},{"origin":"CM01A01-01","id":"BIZENT-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["businessEntity"],"title":"Unique Business entity","logic":"Duplicate keys are rejected"}]

export const bizentRows: BusinessEntity[] = [
  {"businessEntity":"BE1201","name":"Aurum Galleria","companyCode":"1100","project":"1201","address":"Vibhuti Khand, Gomti Nagar","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-11-07","changedOn":"2026-11-30"},
  {"businessEntity":"BE1202","name":"City Bus Terminal","companyCode":"1100","project":"1202","address":"Alambagh","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-17","changedOn":"2026-12-08"},
  {"businessEntity":"BE1204","name":"Aurum Grand","companyCode":"1100","project":"1204","address":"Hazratganj","status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-09-15","changedOn":"2026-12-12"}
]
