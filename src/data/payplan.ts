// Entity: Payment plans — SD01 - Unit Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PaymentPlan {
  plan: string
  project: string
  type: string
  milestones: number
  booking: number
  discountForPlan: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const payplanMeta: EntityMeta = {"key":"payplan","file":"payplan","type":"PaymentPlan","title":"Payment plans","module":"SD","area":"SD01 - Unit Sales","idField":"plan","master":true,"report":false,"transactional":false,"origins":["FI03C01-01","SD01A06-01","SD01A06-02","SD01A06-03","SD01A09-01","SD01B01-01","SD01B01-08","SD01B01-09","SD01B01-26","CR01J01-01","CR01K01-01"],"fields":[{"name":"plan","label":"Plan","kind":"text"},{"name":"project","label":"Project","kind":"plant"},{"name":"type","label":"Type","kind":"pick","options":["Construction linked","Time linked","Down payment","Customised"]},{"name":"milestones","label":"Milestones","kind":"qty"},{"name":"booking","label":"Booking %","kind":"pct"},{"name":"discountForPlan","label":"Discount for plan %","kind":"pct"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const payplanSpec: EntitySpec = {"plan":{"label":"Plan","required":true},"project":{"label":"Project","required":true},"type":{"label":"Type","required":true,"enum":["Construction linked","Time linked","Down payment","Customised"]},"milestones":{"label":"Milestones","type":"number","min":0},"booking":{"label":"Booking %","type":"number","min":0,"max":100},"discountForPlan":{"label":"Discount for plan %","type":"number","min":0,"max":100},"status":{"label":"Status","enum":["Active"]}}

export const payplanRules: RuleSpec[] = [{"origin":"FI03C01-01","id":"PAYPLAN-KEY","cls":"numbering","kind":"unique","title":"Plan is the key","logic":"Entered by user, must be unique","fields":["plan"]},{"origin":"FI03C01-01","id":"PAYPLAN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI03C01-01","id":"PAYPLAN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI03C01-01","id":"PAYPLAN-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI03C01-01","id":"PAYPLAN-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"FI03C01-01","id":"PAYPLAN-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Payment plan milestones, Bookings (sales orders)"},{"origin":"FI03C01-01","id":"PAYPLAN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Collections, Sales Admin, Sales Manager, System"},{"origin":"FI03C01-01","id":"PAYPLAN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI03C01-01","id":"PAYPLAN-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["plan"],"title":"Unique Plan","logic":"Duplicate keys are rejected"}]

export const payplanRows: PaymentPlan[] = [
  {"plan":"CLP-CR","project":"1101","type":"Construction linked","milestones":10,"booking":10,"discountForPlan":0,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-12-05","changedOn":"2026-11-25"},
  {"plan":"DPP-CR","project":"1101","type":"Down payment","milestones":3,"booking":10,"discountForPlan":4,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-08-02","changedOn":"2026-11-21"},
  {"plan":"TLP-AV","project":"1102","type":"Time linked","milestones":6,"booking":10,"discountForPlan":0,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-12-09","changedOn":"2026-11-24"}
]
