// Entity: Company codes — ADM00 - Organisation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CompanyCode {
  companyCode: string
  name: string
  gstin: string
  pan: string
  cin: string
  reraPromoterNo: string
  currency: string
  fiscalYearVariant: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const admCoMeta: EntityMeta = {"key":"adm_co","file":"admCo","type":"CompanyCode","title":"Company codes","module":"ADM","area":"ADM00 - Organisation","idField":"companyCode","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"companyCode","label":"Company code","kind":"id","prefix":"CC"},{"name":"name","label":"Name","kind":"text"},{"name":"gstin","label":"GSTIN","kind":"gstin"},{"name":"pan","label":"PAN","kind":"pan"},{"name":"cin","label":"CIN","kind":"text"},{"name":"reraPromoterNo","label":"RERA promoter no.","kind":"text"},{"name":"currency","label":"Currency","kind":"pick","options":["INR"]},{"name":"fiscalYearVariant","label":"Fiscal year variant","kind":"pick","options":["V3 (Apr–Mar)"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const admCoSpec: EntitySpec = {"companyCode":{"label":"Company code","required":true},"name":{"label":"Name","required":true},"gstin":{"label":"GSTIN","type":"gstin"},"pan":{"label":"PAN","required":true,"type":"pan"},"cin":{"label":"CIN"},"reraPromoterNo":{"label":"RERA promoter no."},"currency":{"label":"Currency","enum":["INR"]},"fiscalYearVariant":{"label":"Fiscal year variant","enum":["V3 (Apr–Mar)"]},"status":{"label":"Status","enum":["Active"]}}

export const admCoRules: RuleSpec[] = [{"origin":"","id":"ADMCO-NUM","cls":"numbering","kind":"numbering","title":"Auto number Company code","logic":"Next number = highest CC… + 1, gap-free","field":"companyCode","prefix":"CC","start":1000},{"origin":"","id":"ADMCO-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"ADMCO-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"ADMCO-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"ADMCO-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Projects and sites (plants), Business entities"},{"origin":"","id":"ADMCO-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Superadmin only"},{"origin":"","id":"ADMCO-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"ADMCO-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["companyCode"],"title":"Unique Company code","logic":"Duplicate keys are rejected"}]

export const admCoRows: CompanyCode[] = [
  {"companyCode":"1100","name":"Real Estate Corp – company code 1100","gstin":"09AAAAA0000A1Z5","pan":"AAAAA0000A","cin":"sample","reraPromoterNo":"sample","currency":"INR","fiscalYearVariant":"V3 (Apr–Mar)","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-05","changedOn":"2026-11-28"},
  {"companyCode":"1200","name":"Real Estate Corp – company code 1200","gstin":"09AAAAA0000B1Z4","pan":"AAAAA0000B","cin":"sample","reraPromoterNo":"sample","currency":"INR","fiscalYearVariant":"V3 (Apr–Mar)","status":"Active","createdBy":"T. Khanna","createdOn":"2026-10-09","changedOn":"2026-11-24"},
  {"companyCode":"1400","name":"Real Estate Corp – company code 1400","gstin":"09AAAAA0000C1Z3","pan":"AAAAA0000C","cin":"sample","reraPromoterNo":"sample","currency":"INR","fiscalYearVariant":"V3 (Apr–Mar)","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-12-05","changedOn":"2026-11-26"},
  {"companyCode":"1600","name":"Real Estate Corp – company code 1600","gstin":"09AAAAA0000D1Z2","pan":"AAAAA0000D","cin":"sample","reraPromoterNo":"sample","currency":"INR","fiscalYearVariant":"V3 (Apr–Mar)","status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-05","changedOn":"2026-11-27"}
]
