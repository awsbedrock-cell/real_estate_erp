// Entity: Payment plan milestones — SD01 - Unit Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PaymentPlanMilestone {
  plan: string
  seq: number
  milestone: string
  due: number
  poc: number
  dueRule: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const planlineMeta: EntityMeta = {"key":"planline","file":"planline","type":"PaymentPlanMilestone","title":"Payment plan milestones","module":"SD","area":"SD01 - Unit Sales","idField":"plan","master":true,"report":false,"transactional":false,"origins":["FI03C01-01","SD01A09-01","SD01B01-01","SD01B01-08","SD01B01-09","SD01B01-26","CR01J01-01","CR01K01-01"],"fields":[{"name":"plan","label":"Plan","kind":"ref","ref":"payplan"},{"name":"seq","label":"Seq","kind":"qty"},{"name":"milestone","label":"Milestone","kind":"text"},{"name":"due","label":"Due %","kind":"pct"},{"name":"poc","label":"POC %","kind":"pct"},{"name":"dueRule","label":"Due rule","kind":"pick","options":["On booking","Within 30 days of booking","On stage completion","On offer of possession"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const planlineSpec: EntitySpec = {"plan":{"label":"Plan","required":true},"seq":{"label":"Seq","required":true,"type":"number","min":0},"milestone":{"label":"Milestone","required":true},"due":{"label":"Due %","required":true,"type":"number","min":0,"max":100},"poc":{"label":"POC %","type":"number","min":0,"max":100},"dueRule":{"label":"Due rule","enum":["On booking","Within 30 days of booking","On stage completion","On offer of possession"]},"status":{"label":"Status","enum":["Active"]}}

export const planlineRules: RuleSpec[] = [{"origin":"FI03C01-01","id":"PLANLINE-KEY","cls":"numbering","kind":"unique","title":"Plan is the key","logic":"Entered by user, must be unique","fields":["plan"]},{"origin":"FI03C01-01","id":"PLANLINE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI03C01-01","id":"PLANLINE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI03C01-01","id":"PLANLINE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI03C01-01","id":"PLANLINE-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Payment plans"},{"origin":"FI03C01-01","id":"PLANLINE-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"FI03C01-01","id":"PLANLINE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Collections, Sales Admin, Sales Manager, System"},{"origin":"FI03C01-01","id":"PLANLINE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI03C01-01","id":"PLANLINE-REF-plan","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"plan","ref":"payplan","title":"Plan must exist","logic":"Plan must exist in Payment plans; referenced records cannot be deleted"},{"origin":"FI03C01-01","id":"PLANLINE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["plan"],"title":"Unique Plan","logic":"Duplicate keys are rejected"}]

export const planlineRows: PaymentPlanMilestone[] = [
  {"plan":"CLP-CR","seq":1,"milestone":"On booking","due":10,"poc":0,"dueRule":"On booking","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-12-15","changedOn":"2026-12-16"},
  {"plan":"CLP-CR","seq":2,"milestone":"Within 30 days of booking (agreement)","due":10,"poc":0,"dueRule":"Within 30 days of booking","status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-22","changedOn":"2026-12-15"},
  {"plan":"CLP-CR","seq":3,"milestone":"On completion of foundation","due":10,"poc":10,"dueRule":"On stage completion","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-12-14","changedOn":"2026-11-24"},
  {"plan":"CLP-CR","seq":4,"milestone":"On casting of 5th slab","due":10,"poc":25,"dueRule":"On stage completion","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-08-27","changedOn":"2026-12-16"},
  {"plan":"CLP-CR","seq":5,"milestone":"On casting of 10th slab","due":10,"poc":40,"dueRule":"On stage completion","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-07-20","changedOn":"2026-12-08"},
  {"plan":"CLP-CR","seq":6,"milestone":"On casting of 15th slab","due":10,"poc":55,"dueRule":"On stage completion","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-10-20","changedOn":"2026-12-05"},
  {"plan":"CLP-CR","seq":7,"milestone":"On casting of 20th slab","due":10,"poc":70,"dueRule":"On stage completion","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-07-20","changedOn":"2026-12-11"},
  {"plan":"CLP-CR","seq":8,"milestone":"On casting of top slab","due":10,"poc":80,"dueRule":"On stage completion","status":"Active","createdBy":"T. Khanna","createdOn":"2026-11-18","changedOn":"2026-12-10"},
  {"plan":"CLP-CR","seq":9,"milestone":"On brickwork and plaster","due":10,"poc":90,"dueRule":"On stage completion","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-09-11","changedOn":"2026-11-16"},
  {"plan":"CLP-CR","seq":10,"milestone":"On offer of possession","due":10,"poc":100,"dueRule":"On offer of possession","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-12-10","changedOn":"2026-12-02"},
  {"plan":"DPP-CR","seq":1,"milestone":"On booking","due":10,"poc":0,"dueRule":"On booking","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-09-22","changedOn":"2026-11-16"},
  {"plan":"DPP-CR","seq":2,"milestone":"Within 45 days of booking","due":85,"poc":0,"dueRule":"Within 30 days of booking","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-11-10","changedOn":"2026-11-17"},
  {"plan":"DPP-CR","seq":3,"milestone":"On offer of possession","due":5,"poc":100,"dueRule":"On offer of possession","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-11-20","changedOn":"2026-12-04"},
  {"plan":"TLP-AV","seq":1,"milestone":"On booking","due":10,"poc":0,"dueRule":"On booking","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-11-17","changedOn":"2026-12-08"},
  {"plan":"TLP-AV","seq":2,"milestone":"Within 30 days of booking (agreement)","due":15,"poc":0,"dueRule":"Within 30 days of booking","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-07-21","changedOn":"2026-12-08"},
  {"plan":"TLP-AV","seq":3,"milestone":"On completion of roads and sewer","due":25,"poc":40,"dueRule":"On stage completion","status":"Active","createdBy":"H. Saxena","createdOn":"2026-10-28","changedOn":"2026-11-18"},
  {"plan":"TLP-AV","seq":4,"milestone":"On completion of boundary and power","due":20,"poc":60,"dueRule":"On stage completion","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-08-31","changedOn":"2026-11-30"},
  {"plan":"TLP-AV","seq":5,"milestone":"On completion certificate","due":20,"poc":90,"dueRule":"On stage completion","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-11-03","changedOn":"2026-11-18"},
  {"plan":"TLP-AV","seq":6,"milestone":"On offer of possession","due":10,"poc":100,"dueRule":"On offer of possession","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-07-31","changedOn":"2026-12-04"}
]
