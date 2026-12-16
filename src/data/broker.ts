// Entity: Channel partners (brokers) — SD01 - Unit Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ChannelPartner {
  broker: string
  name: string
  reraAgentNo: string
  pan: string
  gstin: string
  commission: number
  bookingsYtd: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const brokerMeta: EntityMeta = {"key":"broker","file":"broker","type":"ChannelPartner","title":"Channel partners (brokers)","module":"SD","area":"SD01 - Unit Sales","idField":"broker","master":true,"report":false,"transactional":false,"origins":["SD01A05-01","SD01A05-02","SD01A05-03","SD01A05-04"],"fields":[{"name":"broker","label":"Broker","kind":"id","prefix":"CP"},{"name":"name","label":"Name","kind":"text"},{"name":"reraAgentNo","label":"RERA agent no.","kind":"text"},{"name":"pan","label":"PAN","kind":"pan"},{"name":"gstin","label":"GSTIN","kind":"gstin"},{"name":"commission","label":"Commission %","kind":"pct"},{"name":"bookingsYtd","label":"Bookings YTD","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Active","Blocked"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const brokerSpec: EntitySpec = {"broker":{"label":"Broker","required":true},"name":{"label":"Name","required":true},"reraAgentNo":{"label":"RERA agent no.","required":true},"pan":{"label":"PAN","required":true,"type":"pan"},"gstin":{"label":"GSTIN","type":"gstin"},"commission":{"label":"Commission %","type":"number","min":0,"max":100},"bookingsYtd":{"label":"Bookings YTD","type":"number","min":0},"status":{"label":"Status","enum":["Active","Blocked"]}}

export const brokerRules: RuleSpec[] = [{"origin":"SD01A05-01","id":"BROKER-NUM","cls":"numbering","kind":"numbering","title":"Auto number Broker","logic":"Next number = highest CP… + 1, gap-free","field":"broker","prefix":"CP","start":7000},{"origin":"SD01A05-01","id":"BROKER-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"SD01A05-01","id":"BROKER-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active","Blocked"],"title":"Status flow","logic":"Active → Blocked"},{"origin":"SD01A05-01","id":"BROKER-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"SD01A05-01","id":"BROKER-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Bookings (sales orders), Brokerage payable"},{"origin":"SD01A05-01","id":"BROKER-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Sales Admin"},{"origin":"SD01A05-01","id":"BROKER-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"SD01A05-01","id":"BROKER-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["broker"],"title":"Unique Broker","logic":"Duplicate keys are rejected"}]

export const brokerRows: ChannelPartner[] = [
  {"broker":"CP7001","name":"Channel partner A","reraAgentNo":"RERA-AGENT-A","pan":"ABCFK8080Q","gstin":"07AABFK5813L1Z5","commission":2,"bookingsYtd":9,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-08-29","changedOn":"2026-12-03"},
  {"broker":"CP7002","name":"Channel partner B","reraAgentNo":"RERA-AGENT-B","pan":"ABCFK7746Q","gstin":"07AABTK6094L1Z6","commission":2.5,"bookingsYtd":12,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-07-24","changedOn":"2026-12-09"},
  {"broker":"CP7003","name":"Channel partner C","reraAgentNo":"RERA-AGENT-C","pan":"ABCFK3813Q","gstin":"27AABPK7750L1Z7","commission":2,"bookingsYtd":9,"status":"Active","createdBy":"A. Kapoor","createdOn":"2026-10-08","changedOn":"2026-11-19"},
  {"broker":"CP7004","name":"Channel partner D","reraAgentNo":"RERA-AGENT-D","pan":"ABCFK7038Q","gstin":"07AABHK7995L1Z8","commission":1.5,"bookingsYtd":11,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-03","changedOn":"2026-12-06"},
  {"broker":"CP7005","name":"Channel partner E","reraAgentNo":"RERA-AGENT-E","pan":"ABCFK7372Q","gstin":"27AABPK7116L1Z6","commission":2,"bookingsYtd":7,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-07-22","changedOn":"2026-11-22"},
  {"broker":"CP7006","name":"Channel partner F","reraAgentNo":"RERA-AGENT-F","pan":"ABCFK9551Q","gstin":"27AABFK3607L1Z6","commission":1.5,"bookingsYtd":0,"status":"Blocked","createdBy":"D. Chauhan","createdOn":"2026-09-28","changedOn":"2026-11-17"}
]
