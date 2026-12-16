// Entity: Notices and renewals — CM04 - Contract Termination. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface LeaseNotice {
  notice: string
  lease: string
  type: string
  givenOn: string
  effective: string
  withinLockIn: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const noticeMeta: EntityMeta = {"key":"notice","file":"notice","type":"LeaseNotice","title":"Notices and renewals","module":"CLM","area":"CM04 - Contract Termination","idField":"notice","master":false,"report":false,"transactional":true,"origins":["CM04A01-01","CM04B01-01","CM04B01-02","CM05A01-01"],"fields":[{"name":"notice","label":"Notice","kind":"id","prefix":"NT"},{"name":"lease","label":"Lease","kind":"ref","ref":"lease"},{"name":"type","label":"Type","kind":"pick","options":["Tenant notice","Landlord notice","Renewal"]},{"name":"givenOn","label":"Given on","kind":"date"},{"name":"effective","label":"Effective","kind":"date"},{"name":"withinLockIn","label":"Within lock-in","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Given","Reversed","Renewed"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const noticeSpec: EntitySpec = {"notice":{"label":"Notice","required":true},"lease":{"label":"Lease","required":true},"type":{"label":"Type","enum":["Tenant notice","Landlord notice","Renewal"]},"givenOn":{"label":"Given on","type":"date"},"effective":{"label":"Effective","type":"date"},"withinLockIn":{"label":"Within lock-in","enum":["Yes","No"]},"status":{"label":"Status","enum":["Given","Reversed","Renewed"]}}

export const noticeRules: RuleSpec[] = [{"origin":"CM04A01-01","id":"R-CL-05","cls":"completeness / maker-checker","kind":"policy","title":"Lock-in on notice","logic":"Notice inside the lock-in period makes rent for the remaining lock-in payable."},{"origin":"CM04A01-01","id":"NOTICE-NUM","cls":"numbering","kind":"numbering","title":"Auto number Notice","logic":"Next number = highest NT… + 1, gap-free","field":"notice","prefix":"NT","start":40},{"origin":"CM04A01-01","id":"NOTICE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CM04A01-01","id":"NOTICE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Given","Reversed","Renewed"],"title":"Status flow","logic":"Given → Reversed → Renewed"},{"origin":"CM04A01-01","id":"NOTICE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CM04A01-01","id":"NOTICE-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CM04A01-01","id":"NOTICE-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Lease-out contracts"},{"origin":"CM04A01-01","id":"NOTICE-DUE-effective","cls":"time-based jobs","kind":"flag","check":"overdue","field":"effective","title":"Effective passed","logic":"Open record with Effective before today is flagged (nightly job)"},{"origin":"CM04A01-01","id":"NOTICE-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CM04A01-01","id":"NOTICE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Leasing Manager"},{"origin":"CM04A01-01","id":"NOTICE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CM04A01-01","id":"NOTICE-REF-lease","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"lease","ref":"lease","title":"Lease must exist","logic":"Lease must exist in Lease-out contracts; referenced records cannot be deleted"},{"origin":"CM04A01-01","id":"NOTICE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["notice"],"title":"Unique Notice","logic":"Duplicate keys are rejected"}]

export const noticeRows: LeaseNotice[] = [
  {"notice":"NT41","lease":"LC1201007","type":"Renewal","givenOn":"2026-11-26","effective":"2027-03-26","withinLockIn":"No","status":"Renewed","createdBy":"R. Malhotra","createdOn":"2026-11-26","changedOn":"2026-11-26"},
  {"notice":"NT42","lease":"LC1201015","type":"Tenant notice","givenOn":"2026-11-04","effective":"2027-02-02","withinLockIn":"No","status":"Given","createdBy":"T. Khanna","createdOn":"2026-11-04","changedOn":"2026-12-05"}
]
