// Entity: Lead sources and channels — CR01 - Pre Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface LeadSource {
  source: string
  type: string
  integration: string
  costPerLead: number
  slaMinutes: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const channelMeta: EntityMeta = {"key":"channel","file":"channel","type":"LeadSource","title":"Lead sources and channels","module":"CRM","area":"CR01 - Pre Sales","idField":"source","master":true,"report":false,"transactional":false,"origins":["CR01A01-01","CR01A01-02","CR01B01-01","CR01C01-01","CR01D01-01","CR01D02-01","CR01E01-01","CR01E02-01","CR01F01-01","CR01F02-01","CR01H01-01","CR01I01-01","CR01L01-01","CR01M01-01","CR01M01-02","CR01M01-03","CR01M01-04","CR01M01-05","CR01M01-06"],"fields":[{"name":"source","label":"Source","kind":"text"},{"name":"type","label":"Type","kind":"pick","options":["Portal","Social","Search","Walk-in","Channel partner","Referral","Event"]},{"name":"integration","label":"Integration","kind":"pick","options":["API","Lead form","Manual"]},{"name":"costPerLead","label":"Cost per lead ₹","kind":"money"},{"name":"slaMinutes","label":"SLA minutes","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const channelSpec: EntitySpec = {"source":{"label":"Source","required":true},"type":{"label":"Type","enum":["Portal","Social","Search","Walk-in","Channel partner","Referral","Event"]},"integration":{"label":"Integration","enum":["API","Lead form","Manual"]},"costPerLead":{"label":"Cost per lead ₹","type":"money","min":0},"slaMinutes":{"label":"SLA minutes","type":"number","min":0},"status":{"label":"Status","enum":["Active"]}}

export const channelRules: RuleSpec[] = [{"origin":"CR01A01-01","id":"CHANNEL-KEY","cls":"numbering","kind":"unique","title":"Source is the key","logic":"Entered by user, must be unique","fields":["source"]},{"origin":"CR01A01-01","id":"CHANNEL-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CR01A01-01","id":"CHANNEL-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"CR01A01-01","id":"CHANNEL-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CR01A01-01","id":"CHANNEL-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"CR01A01-01","id":"CHANNEL-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Leads"},{"origin":"CR01A01-01","id":"CHANNEL-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: System, Pre-sales Executive, Sales Manager, Sales Head"},{"origin":"CR01A01-01","id":"CHANNEL-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CR01A01-01","id":"CHANNEL-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["source"],"title":"Unique Source","logic":"Duplicate keys are rejected"}]

export const channelRows: LeadSource[] = [
  {"source":"99acres","type":"Portal","integration":"API","costPerLead":1800,"slaMinutes":15,"status":"Active","createdBy":"H. Saxena","createdOn":"2026-11-25","changedOn":"2026-11-17"},
  {"source":"MagicBricks","type":"Portal","integration":"API","costPerLead":1650,"slaMinutes":15,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-14","changedOn":"2026-12-14"},
  {"source":"Facebook lead form","type":"Social","integration":"Lead form","costPerLead":620,"slaMinutes":15,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-11-29","changedOn":"2026-11-18"},
  {"source":"Google Ads","type":"Search","integration":"Lead form","costPerLead":940,"slaMinutes":15,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-10-03","changedOn":"2026-12-09"},
  {"source":"Walk-in","type":"Walk-in","integration":"Manual","costPerLead":0,"slaMinutes":15,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-09-25","changedOn":"2026-12-07"},
  {"source":"Channel partner","type":"Channel partner","integration":"Manual","costPerLead":0,"slaMinutes":15,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-10-09","changedOn":"2026-12-04"},
  {"source":"Referral (resident)","type":"Referral","integration":"Manual","costPerLead":0,"slaMinutes":15,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-07-27","changedOn":"2026-11-23"},
  {"source":"Luxury expo Dubai","type":"Event","integration":"Manual","costPerLead":3800,"slaMinutes":15,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-07-24","changedOn":"2026-11-29"}
]
