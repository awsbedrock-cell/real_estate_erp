// Entity: Fixed assets — FI06 - Asset Accounting. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Asset {
  asset: string
  description: string
  class: string
  project: string
  cost: number
  depKey: string
  accDepreciation: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const assetMeta: EntityMeta = {"key":"asset","file":"asset","type":"Asset","title":"Fixed assets","module":"FI","area":"FI06 - Asset Accounting","idField":"asset","master":false,"report":false,"transactional":true,"origins":["FI01A04-01","FI01A04-02","FI01A04-03","FI01A04-04","FI03A02-01","FI06A01-01","FI06A02-01","FI06A02-02","FI06A02-03","FI06A03-01","FI06A04-01","FI06A05-01","FI06A06-01","FI06A07-01","FI06A08-01","FI09A05-01","FI10C05-01","CM02A01-06"],"fields":[{"name":"asset","label":"Asset","kind":"id","prefix":"AS"},{"name":"description","label":"Description","kind":"text"},{"name":"class","label":"Class","kind":"pick","options":["Plant & machinery","Vehicles","Office equipment","Land (capitalised)","AUC"]},{"name":"project","label":"Project","kind":"plant"},{"name":"cost","label":"Cost ₹","kind":"money"},{"name":"depKey","label":"Dep. key","kind":"pick","options":["WDV 15%","SLM 5% residual"]},{"name":"accDepreciation","label":"Acc. depreciation ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Active","Retired"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const assetSpec: EntitySpec = {"asset":{"label":"Asset","required":true},"description":{"label":"Description","required":true},"class":{"label":"Class","enum":["Plant & machinery","Vehicles","Office equipment","Land (capitalised)","AUC"]},"project":{"label":"Project"},"cost":{"label":"Cost ₹","type":"money","min":0},"depKey":{"label":"Dep. key","enum":["WDV 15%","SLM 5% residual"]},"accDepreciation":{"label":"Acc. depreciation ₹","type":"money","min":0},"status":{"label":"Status","enum":["Active","Retired"]}}

export const assetRules: RuleSpec[] = [{"origin":"FI01A04-01","id":"ASSET-NUM","cls":"numbering","kind":"numbering","title":"Auto number Asset","logic":"Next number = highest AS… + 1, gap-free","field":"asset","prefix":"AS","start":100000},{"origin":"FI01A04-01","id":"ASSET-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI01A04-01","id":"ASSET-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active","Retired"],"title":"Status flow","logic":"Active → Retired"},{"origin":"FI01A04-01","id":"ASSET-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI01A04-01","id":"ASSET-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI01A04-01","id":"ASSET-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI01A04-01","id":"ASSET-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI01A04-01","id":"ASSET-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Finance Head, Accounts Receivable, Fixed Assets, General Ledger, Leasing Manager"},{"origin":"FI01A04-01","id":"ASSET-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI01A04-01","id":"ASSET-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["asset"],"title":"Unique Asset","logic":"Duplicate keys are rejected"}]

export const assetRows: Asset[] = [
  {"asset":"AS100001","description":"General","class":"Plant & machinery","project":"1101","cost":32346131,"depKey":"SLM 5% residual","accDepreciation":1651287,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-12-04","changedOn":"2026-11-20"},
  {"asset":"AS100002","description":"Standard","class":"Land (capitalised)","project":"1101","cost":1948710,"depKey":"SLM 5% residual","accDepreciation":885644,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-08-10","changedOn":"2026-11-22"},
  {"asset":"AS100003","description":"Standard","class":"Vehicles","project":"1102","cost":88203263,"depKey":"SLM 5% residual","accDepreciation":1480227,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-21","changedOn":"2026-12-02"},
  {"asset":"AS100004","description":"Standard","class":"Office equipment","project":"1101","cost":30637469,"depKey":"WDV 15%","accDepreciation":980761,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-10-18","changedOn":"2026-11-25"},
  {"asset":"AS100005","description":"Standard","class":"Vehicles","project":"1102","cost":44432363,"depKey":"WDV 15%","accDepreciation":1361255,"status":"Active","createdBy":"H. Saxena","createdOn":"2026-08-01","changedOn":"2026-11-25"},
  {"asset":"AS100006","description":"Regular","class":"Plant & machinery","project":"1102","cost":34055359,"depKey":"SLM 5% residual","accDepreciation":1493083,"status":"Retired","createdBy":"K. Rastogi","createdOn":"2026-12-02","changedOn":"2026-12-12"},
  {"asset":"AS100007","description":"Standard","class":"Vehicles","project":"1101","cost":45365289,"depKey":"SLM 5% residual","accDepreciation":1921305,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-12-07","changedOn":"2026-12-11"},
  {"asset":"AS100008","description":"Standard","class":"Land (capitalised)","project":"1102","cost":59408245,"depKey":"SLM 5% residual","accDepreciation":217051,"status":"Active","createdBy":"H. Saxena","createdOn":"2026-11-28","changedOn":"2026-11-22"},
  {"asset":"AS100009","description":"Regular","class":"Vehicles","project":"1102","cost":21343003,"depKey":"SLM 5% residual","accDepreciation":374317,"status":"Retired","createdBy":"V. Mehrotra","createdOn":"2026-08-28","changedOn":"2026-11-19"},
  {"asset":"AS100010","description":"Regular","class":"Vehicles","project":"1102","cost":44949125,"depKey":"WDV 15%","accDepreciation":827968,"status":"Retired","createdBy":"J. Bajpai","createdOn":"2026-10-06","changedOn":"2026-12-03"},
  {"asset":"AS100011","description":"Regular","class":"Vehicles","project":"1102","cost":83131078,"depKey":"SLM 5% residual","accDepreciation":948966,"status":"Retired","createdBy":"K. Rastogi","createdOn":"2026-11-07","changedOn":"2026-12-11"},
  {"asset":"AS100012","description":"Standard","class":"Vehicles","project":"1101","cost":60681708,"depKey":"SLM 5% residual","accDepreciation":139752,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-08-26","changedOn":"2026-12-12"},
  {"asset":"AS100013","description":"General","class":"AUC","project":"1101","cost":72058580,"depKey":"WDV 15%","accDepreciation":1405185,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-07-24","changedOn":"2026-12-07"},
  {"asset":"AS100014","description":"Regular","class":"Vehicles","project":"1101","cost":17516284,"depKey":"WDV 15%","accDepreciation":771295,"status":"Retired","createdBy":"M. Tandon","createdOn":"2026-09-01","changedOn":"2026-11-18"}
]
