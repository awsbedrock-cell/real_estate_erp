// Entity: Projects and sites (plants) — ADM00 - Organisation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Project {
  projectCode: string
  projectName: string
  companyCode: string
  segment: string
  city: string
  reraRegistrationNo: string
  reraValidTo: string
  escrowAccount70: string
  profitCentre: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const plantMeta: EntityMeta = {"key":"plant","file":"plant","type":"Project","title":"Projects and sites (plants)","module":"ADM","area":"ADM00 - Organisation","idField":"projectCode","master":true,"report":false,"transactional":false,"origins":["FI01A05-01","FI01A05-02","FI01A05-03","FI01A05-04","FI01A06-01","FI01A06-02","FI01A06-03","FI01A06-04","FI10C04-01","SD01A07-01"],"fields":[{"name":"projectCode","label":"Project code","kind":"id","prefix":"P"},{"name":"projectName","label":"Project name","kind":"text"},{"name":"companyCode","label":"Company code","kind":"ref","ref":"adm_co"},{"name":"segment","label":"Segment","kind":"pick","options":["Residential","Plotted","Commercial leasing","Infra (HAM)","Hospitality","Facility"]},{"name":"city","label":"City","kind":"text"},{"name":"reraRegistrationNo","label":"RERA registration no.","kind":"text"},{"name":"reraValidTo","label":"RERA valid to","kind":"date"},{"name":"escrowAccount70","label":"Escrow account (70%)","kind":"text"},{"name":"profitCentre","label":"Profit centre","kind":"text"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const plantSpec: EntitySpec = {"projectCode":{"label":"Project code","required":true},"projectName":{"label":"Project name","required":true},"companyCode":{"label":"Company code"},"segment":{"label":"Segment","required":true,"enum":["Residential","Plotted","Commercial leasing","Infra (HAM)","Hospitality","Facility"]},"city":{"label":"City","required":true},"reraRegistrationNo":{"label":"RERA registration no."},"reraValidTo":{"label":"RERA valid to","type":"date"},"escrowAccount70":{"label":"Escrow account (70%)"},"profitCentre":{"label":"Profit centre"},"status":{"label":"Status","enum":["Active"]}}

export const plantRules: RuleSpec[] = [{"origin":"FI01A05-01","id":"PLANT-NUM","cls":"numbering","kind":"numbering","title":"Auto number Project code","logic":"Next number = highest P… + 1, gap-free","field":"projectCode","prefix":"P","start":1000},{"origin":"FI01A05-01","id":"PLANT-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI01A05-01","id":"PLANT-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI01A05-01","id":"PLANT-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI01A05-01","id":"PLANT-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Company codes"},{"origin":"FI01A05-01","id":"PLANT-DUE-reraValidTo","cls":"time-based jobs","kind":"flag","check":"overdue","field":"reraValidTo","title":"RERA valid to passed","logic":"Open record with RERA valid to before today is flagged (nightly job)"},{"origin":"FI01A05-01","id":"PLANT-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Finance Head, Sales Admin"},{"origin":"FI01A05-01","id":"PLANT-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI01A05-01","id":"PLANT-REF-companyCode","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"companyCode","ref":"adm_co","title":"Company code must exist","logic":"Company code must exist in Company codes; referenced records cannot be deleted"},{"origin":"FI01A05-01","id":"PLANT-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["projectCode"],"title":"Unique Project code","logic":"Duplicate keys are rejected"}]

export const plantRows: Project[] = [
  {"projectCode":"1101","projectName":"The Crest — Gomti Nagar Extension","companyCode":"1100","segment":"Residential","city":"Lucknow","reraRegistrationNo":"UPRERAPRJ118204","reraValidTo":"2029-06-30","escrowAccount70":"50200061234511","profitCentre":"PC1101","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-11-14","changedOn":"2026-11-24"},
  {"projectCode":"1102","projectName":"Aurum Villas — Sultanpur Road","companyCode":"1100","segment":"Plotted","city":"Lucknow","reraRegistrationNo":"UPRERAPRJ120771","reraValidTo":"2028-03-31","escrowAccount70":"50200061234512","profitCentre":"PC1102","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-10","changedOn":"2026-11-19"},
  {"projectCode":"1103","projectName":"Aurum Residency (handed over)","companyCode":"1100","segment":"Facility","city":"Lucknow","reraRegistrationNo":"UPRERAPRJ004512","reraValidTo":"2024-03-31","escrowAccount70":"—","profitCentre":"PC1103","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-12-05","changedOn":"2026-11-26"},
  {"projectCode":"1201","projectName":"Aurum Galleria Mall","companyCode":"1100","segment":"Commercial leasing","city":"Lucknow","reraRegistrationNo":"—","reraValidTo":"","escrowAccount70":"—","profitCentre":"PC1201","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-07-20","changedOn":"2026-11-24"},
  {"projectCode":"1202","projectName":"City Bus Terminal (ABT)","companyCode":"1100","segment":"Commercial leasing","city":"Lucknow","reraRegistrationNo":"—","reraValidTo":"","escrowAccount70":"—","profitCentre":"PC1202","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-08-09","changedOn":"2026-11-24"},
  {"projectCode":"1204","projectName":"Aurum Grand Hotel","companyCode":"1100","segment":"Hospitality","city":"Lucknow","reraRegistrationNo":"—","reraValidTo":"","escrowAccount70":"—","profitCentre":"PC1204","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-09-17","changedOn":"2026-12-08"},
  {"projectCode":"1301","projectName":"Ring Road Package-3 (HAM)","companyCode":"1100","segment":"Infra (HAM)","city":"Lucknow","reraRegistrationNo":"—","reraValidTo":"","escrowAccount70":"—","profitCentre":"PC1301","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-08-13","changedOn":"2026-11-20"}
]
