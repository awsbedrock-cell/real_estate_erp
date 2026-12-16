// Entity: Functional locations — PM01 - Maintenance Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface FunctionalLocation {
  location: string
  description: string
  project: string
  level: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const flocMeta: EntityMeta = {"key":"floc","file":"floc","type":"FunctionalLocation","title":"Functional locations","module":"PM","area":"PM01 - Maintenance Master Data","idField":"location","master":true,"report":false,"transactional":false,"origins":["PM01A01-01"],"fields":[{"name":"location","label":"Location","kind":"text"},{"name":"description","label":"Description","kind":"text"},{"name":"project","label":"Project","kind":"plant"},{"name":"level","label":"Level","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const flocSpec: EntitySpec = {"location":{"label":"Location","required":true},"description":{"label":"Description","required":true},"project":{"label":"Project"},"level":{"label":"Level","type":"number","min":0},"status":{"label":"Status","enum":["Active"]}}

export const flocRules: RuleSpec[] = [{"origin":"PM01A01-01","id":"FLOC-KEY","cls":"numbering","kind":"unique","title":"Location is the key","logic":"Entered by user, must be unique","fields":["location"]},{"origin":"PM01A01-01","id":"FLOC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PM01A01-01","id":"FLOC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"PM01A01-01","id":"FLOC-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PM01A01-01","id":"FLOC-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Equipment"},{"origin":"PM01A01-01","id":"FLOC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Plant & Machinery"},{"origin":"PM01A01-01","id":"FLOC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PM01A01-01","id":"FLOC-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["location"],"title":"Unique Location","logic":"Duplicate keys are rejected"}]

export const flocRows: FunctionalLocation[] = [
  {"location":"1301-CRSH","description":"Crusher plant — project 1301","project":"1301","level":1,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-10-01","changedOn":"2026-11-22"},
  {"location":"1301-HMP","description":"Hot mix plant","project":"1301","level":1,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-12-08","changedOn":"2026-12-16"},
  {"location":"1301-BTCH","description":"Batching plant","project":"1301","level":1,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-10-23","changedOn":"2026-11-18"},
  {"location":"1301-FLEET","description":"Fleet yard","project":"1301","level":1,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-11-08","changedOn":"2026-12-16"},
  {"location":"1101-TC","description":"Tower cranes — project 1101","project":"1101","level":1,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-11-27","changedOn":"2026-12-10"},
  {"location":"1101-HOIST","description":"Passenger hoists — project 1101","project":"1101","level":1,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-10-30","changedOn":"2026-11-22"}
]
