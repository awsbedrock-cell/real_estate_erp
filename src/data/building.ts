// Entity: Buildings — CM01 - Master Data management. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Building {
  building: string
  businessEntity: string
  floors: number
  leasableAreaSqFt: number
  profitCentre: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const buildingMeta: EntityMeta = {"key":"building","file":"building","type":"Building","title":"Buildings","module":"CLM","area":"CM01 - Master Data management","idField":"building","master":true,"report":false,"transactional":false,"origins":["CM01B01-01","CM01B01-02","CM01B01-03"],"fields":[{"name":"building","label":"Building","kind":"text"},{"name":"businessEntity","label":"Business entity","kind":"ref","ref":"bizent"},{"name":"floors","label":"Floors","kind":"qty"},{"name":"leasableAreaSqFt","label":"Leasable area sq.ft.","kind":"num"},{"name":"profitCentre","label":"Profit centre","kind":"text"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const buildingSpec: EntitySpec = {"building":{"label":"Building","required":true},"businessEntity":{"label":"Business entity","required":true},"floors":{"label":"Floors","type":"number","min":0},"leasableAreaSqFt":{"label":"Leasable area sq.ft.","type":"number","min":0},"profitCentre":{"label":"Profit centre"},"status":{"label":"Status","enum":["Active"]}}

export const buildingRules: RuleSpec[] = [{"origin":"CM01B01-01","id":"BUILDING-KEY","cls":"numbering","kind":"unique","title":"Building is the key","logic":"Entered by user, must be unique","fields":["building"]},{"origin":"CM01B01-01","id":"BUILDING-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CM01B01-01","id":"BUILDING-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"CM01B01-01","id":"BUILDING-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CM01B01-01","id":"BUILDING-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Business entities"},{"origin":"CM01B01-01","id":"BUILDING-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Rental units"},{"origin":"CM01B01-01","id":"BUILDING-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Leasing Admin"},{"origin":"CM01B01-01","id":"BUILDING-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CM01B01-01","id":"BUILDING-REF-businessEntity","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"businessEntity","ref":"bizent","title":"Business entity must exist","logic":"Business entity must exist in Business entities; referenced records cannot be deleted"},{"origin":"CM01B01-01","id":"BUILDING-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["building"],"title":"Unique Building","logic":"Duplicate keys are rejected"}]

export const buildingRows: Building[] = [
  {"building":"GAL-MAIN","businessEntity":"BE1201","floors":4,"leasableAreaSqFt":96900,"profitCentre":"PC1201","status":"Active","createdBy":"M. Tandon","createdOn":"2026-09-01","changedOn":"2026-12-11"},
  {"building":"ABT-T1","businessEntity":"BE1202","floors":2,"leasableAreaSqFt":16160,"profitCentre":"PC1202","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-11-06","changedOn":"2026-12-11"}
]
