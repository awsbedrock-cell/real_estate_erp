// Entity: Parking master — SD01 - Unit Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ParkingSlot {
  slot: string
  project: string
  level: string
  type: string
  allottedToUnit: string
  price: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const parkingMeta: EntityMeta = {"key":"parking","file":"parking","type":"ParkingSlot","title":"Parking master","module":"SD","area":"SD01 - Unit Sales","idField":"slot","master":true,"report":false,"transactional":false,"origins":["SD01A02-01","SD01A02-02","SD01A02-03","SD01A02-04","SD01A03-01","SD01A03-02","SD01A03-03","SD01A03-04","SD01A10-01","SD01A10-02","SD01C01-02"],"fields":[{"name":"slot","label":"Slot","kind":"text"},{"name":"project","label":"Project","kind":"plant"},{"name":"level","label":"Level","kind":"pick","options":["B1","B2","Stilt"]},{"name":"type","label":"Type","kind":"pick","options":["Covered","EV-ready covered","Open"]},{"name":"allottedToUnit","label":"Allotted to unit","kind":"text"},{"name":"price","label":"Price ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Available","Allotted"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const parkingSpec: EntitySpec = {"slot":{"label":"Slot","required":true},"project":{"label":"Project","required":true},"level":{"label":"Level","enum":["B1","B2","Stilt"]},"type":{"label":"Type","enum":["Covered","EV-ready covered","Open"]},"allottedToUnit":{"label":"Allotted to unit"},"price":{"label":"Price ₹","type":"money","min":0},"status":{"label":"Status","enum":["Available","Allotted"]}}

export const parkingRules: RuleSpec[] = [{"origin":"SD01A02-01","id":"PARKING-KEY","cls":"numbering","kind":"unique","title":"Slot is the key","logic":"Entered by user, must be unique","fields":["slot"]},{"origin":"SD01A02-01","id":"PARKING-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"SD01A02-01","id":"PARKING-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Available","Allotted"],"title":"Status flow","logic":"Available → Allotted"},{"origin":"SD01A02-01","id":"PARKING-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"SD01A02-01","id":"PARKING-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"SD01A02-01","id":"PARKING-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Sales Admin, Sales Head"},{"origin":"SD01A02-01","id":"PARKING-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"SD01A02-01","id":"PARKING-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["slot"],"title":"Unique Slot","logic":"Duplicate keys are rejected"}]

export const parkingRows: ParkingSlot[] = [
  {"slot":"CR-B1-001","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-09-14","changedOn":"2026-11-30"},
  {"slot":"CR-B1-002","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"D. Chauhan","createdOn":"2026-08-31","changedOn":"2026-12-16"},
  {"slot":"CR-B1-003","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"V. Mehrotra","createdOn":"2026-11-18","changedOn":"2026-11-20"},
  {"slot":"CR-B1-004","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"H. Saxena","createdOn":"2026-08-15","changedOn":"2026-12-03"},
  {"slot":"CR-B1-005","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"D. Chauhan","createdOn":"2026-09-13","changedOn":"2026-12-14"},
  {"slot":"CR-B1-006","project":"1101","level":"B1","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"R. Malhotra","createdOn":"2026-09-14","changedOn":"2026-11-25"},
  {"slot":"CR-B1-007","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"T. Khanna","createdOn":"2026-10-05","changedOn":"2026-11-29"},
  {"slot":"CR-B1-008","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"D. Chauhan","createdOn":"2026-08-21","changedOn":"2026-11-20"},
  {"slot":"CR-B1-009","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"H. Saxena","createdOn":"2026-08-27","changedOn":"2026-12-09"},
  {"slot":"CR-B1-010","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"A. Kapoor","createdOn":"2026-09-04","changedOn":"2026-11-21"},
  {"slot":"CR-B1-011","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"A. Kapoor","createdOn":"2026-08-21","changedOn":"2026-11-20"},
  {"slot":"CR-B1-012","project":"1101","level":"B1","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-11-10","changedOn":"2026-12-16"},
  {"slot":"CR-B1-013","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"V. Mehrotra","createdOn":"2026-12-15","changedOn":"2026-12-04"},
  {"slot":"CR-B1-014","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"S. Srivastava","createdOn":"2026-07-24","changedOn":"2026-11-23"},
  {"slot":"CR-B1-015","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"J. Bajpai","createdOn":"2026-08-11","changedOn":"2026-12-03"},
  {"slot":"CR-B1-016","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"T. Khanna","createdOn":"2026-10-06","changedOn":"2026-11-19"},
  {"slot":"CR-B1-017","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"S. Srivastava","createdOn":"2026-10-30","changedOn":"2026-12-05"},
  {"slot":"CR-B1-018","project":"1101","level":"B1","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"T. Khanna","createdOn":"2026-08-01","changedOn":"2026-12-09"},
  {"slot":"CR-B1-019","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-11-14","changedOn":"2026-12-16"},
  {"slot":"CR-B1-020","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"T. Khanna","createdOn":"2026-08-28","changedOn":"2026-12-04"},
  {"slot":"CR-B1-021","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"N. Agarwal","createdOn":"2026-09-04","changedOn":"2026-12-04"},
  {"slot":"CR-B1-022","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"H. Saxena","createdOn":"2026-10-07","changedOn":"2026-12-13"},
  {"slot":"CR-B1-023","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"P. Iyer","createdOn":"2026-08-22","changedOn":"2026-12-13"},
  {"slot":"CR-B1-024","project":"1101","level":"B1","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"S. Srivastava","createdOn":"2026-10-14","changedOn":"2026-12-05"},
  {"slot":"CR-B1-025","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"J. Bajpai","createdOn":"2026-12-14","changedOn":"2026-12-02"},
  {"slot":"CR-B1-026","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-11-22","changedOn":"2026-12-13"},
  {"slot":"CR-B1-027","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-11-15","changedOn":"2026-12-05"},
  {"slot":"CR-B1-028","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-09-16","changedOn":"2026-11-23"},
  {"slot":"CR-B1-029","project":"1101","level":"B1","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"P. Iyer","createdOn":"2026-11-14","changedOn":"2026-12-01"},
  {"slot":"CR-B1-030","project":"1101","level":"B1","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"H. Saxena","createdOn":"2026-10-10","changedOn":"2026-11-19"},
  {"slot":"CR-B1-031","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-10-27","changedOn":"2026-11-24"},
  {"slot":"CR-B1-032","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"A. Kapoor","createdOn":"2026-10-26","changedOn":"2026-11-30"},
  {"slot":"CR-B1-033","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-10-18","changedOn":"2026-12-11"},
  {"slot":"CR-B1-034","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"N. Agarwal","createdOn":"2026-08-25","changedOn":"2026-12-12"},
  {"slot":"CR-B1-035","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"R. Malhotra","createdOn":"2026-11-09","changedOn":"2026-11-24"},
  {"slot":"CR-B1-036","project":"1101","level":"B2","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"H. Saxena","createdOn":"2026-10-01","changedOn":"2026-12-12"},
  {"slot":"CR-B1-037","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-09-10","changedOn":"2026-12-16"},
  {"slot":"CR-B1-038","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-12-10","changedOn":"2026-12-09"},
  {"slot":"CR-B1-039","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-12-15","changedOn":"2026-12-02"},
  {"slot":"CR-B1-040","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"P. Iyer","createdOn":"2026-08-08","changedOn":"2026-11-16"},
  {"slot":"CR-B1-041","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"V. Mehrotra","createdOn":"2026-08-10","changedOn":"2026-11-20"},
  {"slot":"CR-B1-042","project":"1101","level":"B2","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"T. Khanna","createdOn":"2026-11-29","changedOn":"2026-11-30"},
  {"slot":"CR-B1-043","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"S. Srivastava","createdOn":"2026-11-05","changedOn":"2026-12-10"},
  {"slot":"CR-B1-044","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-07-19","changedOn":"2026-11-25"},
  {"slot":"CR-B1-045","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-09-06","changedOn":"2026-11-18"},
  {"slot":"CR-B1-046","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"P. Iyer","createdOn":"2026-08-03","changedOn":"2026-12-10"},
  {"slot":"CR-B1-047","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-12-04","changedOn":"2026-11-18"},
  {"slot":"CR-B1-048","project":"1101","level":"B2","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"R. Malhotra","createdOn":"2026-09-24","changedOn":"2026-11-19"},
  {"slot":"CR-B1-049","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"N. Agarwal","createdOn":"2026-07-30","changedOn":"2026-12-09"},
  {"slot":"CR-B1-050","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"T. Khanna","createdOn":"2026-11-14","changedOn":"2026-11-29"},
  {"slot":"CR-B1-051","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"M. Tandon","createdOn":"2026-12-10","changedOn":"2026-12-15"},
  {"slot":"CR-B1-052","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"A. Kapoor","createdOn":"2026-11-08","changedOn":"2026-12-11"},
  {"slot":"CR-B1-053","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"T. Khanna","createdOn":"2026-07-30","changedOn":"2026-12-11"},
  {"slot":"CR-B1-054","project":"1101","level":"B2","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"N. Agarwal","createdOn":"2026-10-02","changedOn":"2026-11-18"},
  {"slot":"CR-B1-055","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-11-03","changedOn":"2026-11-17"},
  {"slot":"CR-B1-056","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"A. Kapoor","createdOn":"2026-12-06","changedOn":"2026-12-01"},
  {"slot":"CR-B1-057","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"K. Rastogi","createdOn":"2026-11-04","changedOn":"2026-11-16"},
  {"slot":"CR-B1-058","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"S. Srivastava","createdOn":"2026-08-02","changedOn":"2026-11-28"},
  {"slot":"CR-B1-059","project":"1101","level":"B2","type":"Covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"J. Bajpai","createdOn":"2026-09-18","changedOn":"2026-12-12"},
  {"slot":"CR-B1-060","project":"1101","level":"B2","type":"EV-ready covered","allottedToUnit":"","price":600000,"status":"Available","createdBy":"D. Chauhan","createdOn":"2026-11-26","changedOn":"2026-12-07"}
]
