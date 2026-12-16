// Entity: House banks and accounts — FI01 - Accounting Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface BankAccount {
  accountId: string
  bank: string
  type: string
  ifsc: string
  accountNo: string
  project: string
  balance: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const bankMeta: EntityMeta = {"key":"bank","file":"bank","type":"BankAccount","title":"House banks and accounts","module":"FI","area":"FI01 - Accounting Master Data","idField":"accountId","master":true,"report":false,"transactional":false,"origins":["FI01A03-01","FI01A03-02","FI01A03-03","FI10C03-01"],"fields":[{"name":"accountId","label":"Account ID","kind":"text"},{"name":"bank","label":"Bank","kind":"pick","options":["ICICI Bank","SBI","PNB","HDFC Bank"]},{"name":"type","label":"Type","kind":"pick","options":["Current","OD","Escrow (RERA 70%)","Collection (VAN)"]},{"name":"ifsc","label":"IFSC","kind":"text"},{"name":"accountNo","label":"Account no.","kind":"text"},{"name":"project","label":"Project","kind":"plant"},{"name":"balance","label":"Balance ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const bankSpec: EntitySpec = {"accountId":{"label":"Account ID","required":true},"bank":{"label":"Bank","required":true,"enum":["ICICI Bank","SBI","PNB","HDFC Bank"]},"type":{"label":"Type","required":true,"enum":["Current","OD","Escrow (RERA 70%)","Collection (VAN)"]},"ifsc":{"label":"IFSC"},"accountNo":{"label":"Account no."},"project":{"label":"Project"},"balance":{"label":"Balance ₹","type":"number"},"status":{"label":"Status","enum":["Active"]}}

export const bankRules: RuleSpec[] = [{"origin":"FI01A03-01","id":"BANK-KEY","cls":"numbering","kind":"unique","title":"Account ID is the key","logic":"Entered by user, must be unique","fields":["accountId"]},{"origin":"FI01A03-01","id":"BANK-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI01A03-01","id":"BANK-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI01A03-01","id":"BANK-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI01A03-01","id":"BANK-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Payment runs, Bank statement lines (BRS)"},{"origin":"FI01A03-01","id":"BANK-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Finance Head"},{"origin":"FI01A03-01","id":"BANK-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI01A03-01","id":"BANK-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["accountId"],"title":"Unique Account ID","logic":"Duplicate keys are rejected"}]

export const bankRows: BankAccount[] = [
  {"accountId":"ICI01","bank":"ICICI Bank","type":"Current","ifsc":"ICIC0000104","accountNo":"010405001234","project":"1101","balance":184000000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-08-19","changedOn":"2026-12-12"},
  {"accountId":"ICI02","bank":"ICICI Bank","type":"Escrow (RERA 70%)","ifsc":"ICIC0000104","accountNo":"010405001299","project":"1101","balance":522803487,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-10-07","changedOn":"2026-11-21"},
  {"accountId":"ICI03","bank":"ICICI Bank","type":"Collection (VAN)","ifsc":"ICIC0000104","accountNo":"010405009911","project":"1101","balance":21400000,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-12-04","changedOn":"2026-11-29"},
  {"accountId":"SBI01","bank":"SBI","type":"OD","ifsc":"SBIN0001234","accountNo":"38921004455","project":"1101","balance":-96000000,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-08-27","changedOn":"2026-12-16"},
  {"accountId":"SBI02","bank":"SBI","type":"Escrow (RERA 70%)","ifsc":"SBIN0001234","accountNo":"38921004466","project":"1102","balance":61000000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-10-06","changedOn":"2026-11-25"},
  {"accountId":"PNB01","bank":"PNB","type":"Current","ifsc":"PUNB0123400","accountNo":"1234002100045","project":"1201","balance":42800000,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-11-26","changedOn":"2026-11-22"},
  {"accountId":"PNB02","bank":"PNB","type":"Current","ifsc":"PUNB0123400","accountNo":"1234002100046","project":"1301","balance":118000000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-07-24","changedOn":"2026-12-14"}
]
