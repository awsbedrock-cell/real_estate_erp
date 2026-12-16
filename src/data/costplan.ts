// Entity: Cost plan (versions) — PS02 - Cost Planning and Budget. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CostPlanLine {
  line: string
  wbs: string
  costElement: string
  version: string
  planned: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const costplanMeta: EntityMeta = {"key":"costplan","file":"costplan","type":"CostPlanLine","title":"Cost plan (versions)","module":"PS","area":"PS02 - Cost Planning and Budget","idField":"line","master":true,"report":false,"transactional":false,"origins":["PS02A01-01","PS02A01-02"],"fields":[{"name":"line","label":"Line","kind":"id","prefix":"CPL"},{"name":"wbs","label":"WBS","kind":"ref","ref":"wbs"},{"name":"costElement","label":"Cost element","kind":"pick","options":["Civil","Structure steel","RMC","Finishes","MEP","Lifts","Facade","Landscape","Approvals"]},{"name":"version","label":"Version","kind":"pick","options":["V0 original","V1 revised"]},{"name":"planned","label":"Planned ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const costplanSpec: EntitySpec = {"line":{"label":"Line","required":true},"wbs":{"label":"WBS","required":true},"costElement":{"label":"Cost element","enum":["Civil","Structure steel","RMC","Finishes","MEP","Lifts","Facade","Landscape","Approvals"]},"version":{"label":"Version","enum":["V0 original","V1 revised"]},"planned":{"label":"Planned ₹","type":"money","min":0},"status":{"label":"Status","enum":["Active"]}}

export const costplanRules: RuleSpec[] = [{"origin":"PS02A01-01","id":"COSTPLAN-NUM","cls":"numbering","kind":"numbering","title":"Auto number Line","logic":"Next number = highest CPL… + 1, gap-free","field":"line","prefix":"CPL","start":100},{"origin":"PS02A01-01","id":"COSTPLAN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PS02A01-01","id":"COSTPLAN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"PS02A01-01","id":"COSTPLAN-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PS02A01-01","id":"COSTPLAN-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of WBS elements"},{"origin":"PS02A01-01","id":"COSTPLAN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Project Planner"},{"origin":"PS02A01-01","id":"COSTPLAN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PS02A01-01","id":"COSTPLAN-REF-wbs","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"wbs","ref":"wbs","title":"WBS must exist","logic":"WBS must exist in WBS elements; referenced records cannot be deleted"},{"origin":"PS02A01-01","id":"COSTPLAN-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["line"],"title":"Unique Line","logic":"Duplicate keys are rejected"}]

export const costplanRows: CostPlanLine[] = [
  {"line":"CPL101","wbs":"P-1101.A","costElement":"Civil","version":"V0 original","planned":204600000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-08-09","changedOn":"2026-11-16"},
  {"line":"CPL102","wbs":"P-1101.A","costElement":"Structure steel","version":"V0 original","planned":150040000,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-08-12","changedOn":"2026-12-05"},
  {"line":"CPL103","wbs":"P-1101.A","costElement":"RMC","version":"V0 original","planned":136400000,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-12-12","changedOn":"2026-12-01"},
  {"line":"CPL104","wbs":"P-1101.A","costElement":"Finishes","version":"V0 original","planned":109120000,"status":"Active","createdBy":"H. Saxena","createdOn":"2026-08-17","changedOn":"2026-12-03"},
  {"line":"CPL105","wbs":"P-1101.A","costElement":"MEP","version":"V0 original","planned":81840000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-07-24","changedOn":"2026-11-27"},
  {"line":"CPL106","wbs":"P-1101.B","costElement":"Civil","version":"V0 original","planned":253500000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-08","changedOn":"2026-11-17"},
  {"line":"CPL107","wbs":"P-1101.B","costElement":"Structure steel","version":"V0 original","planned":185900000,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-08-04","changedOn":"2026-11-19"},
  {"line":"CPL108","wbs":"P-1101.B","costElement":"RMC","version":"V0 original","planned":169000000,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-11-03","changedOn":"2026-11-18"},
  {"line":"CPL109","wbs":"P-1101.B","costElement":"Finishes","version":"V0 original","planned":135200000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-09-10","changedOn":"2026-12-05"},
  {"line":"CPL110","wbs":"P-1101.B","costElement":"MEP","version":"V0 original","planned":101400000,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-11-20","changedOn":"2026-12-15"},
  {"line":"CPL111","wbs":"P-1101.C","costElement":"Civil","version":"V0 original","planned":270600000,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-11-24","changedOn":"2026-11-24"},
  {"line":"CPL112","wbs":"P-1101.C","costElement":"Structure steel","version":"V0 original","planned":198440000,"status":"Active","createdBy":"H. Saxena","createdOn":"2026-11-03","changedOn":"2026-11-22"},
  {"line":"CPL113","wbs":"P-1101.C","costElement":"RMC","version":"V0 original","planned":180400000,"status":"Active","createdBy":"D. Chauhan","createdOn":"2026-09-23","changedOn":"2026-12-08"},
  {"line":"CPL114","wbs":"P-1101.C","costElement":"Finishes","version":"V0 original","planned":144320000,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-09-27","changedOn":"2026-12-08"},
  {"line":"CPL115","wbs":"P-1101.C","costElement":"MEP","version":"V0 original","planned":108240000,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-09-01","changedOn":"2026-12-15"},
  {"line":"CPL116","wbs":"P-1101.INF","costElement":"Civil","version":"V0 original","planned":64200000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-08-02","changedOn":"2026-12-13"},
  {"line":"CPL117","wbs":"P-1101.INF","costElement":"Structure steel","version":"V0 original","planned":47080000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-11-26","changedOn":"2026-11-16"},
  {"line":"CPL118","wbs":"P-1101.INF","costElement":"RMC","version":"V0 original","planned":42800000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-09-18","changedOn":"2026-11-25"},
  {"line":"CPL119","wbs":"P-1101.INF","costElement":"Finishes","version":"V0 original","planned":34240000,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-09-09","changedOn":"2026-11-20"},
  {"line":"CPL120","wbs":"P-1101.INF","costElement":"MEP","version":"V0 original","planned":25680000,"status":"Active","createdBy":"A. Kapoor","createdOn":"2026-09-17","changedOn":"2026-12-07"},
  {"line":"CPL121","wbs":"P-1101.AMN","costElement":"Civil","version":"V0 original","planned":50400000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-07-31","changedOn":"2026-11-28"},
  {"line":"CPL122","wbs":"P-1101.AMN","costElement":"Structure steel","version":"V0 original","planned":36960000,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-11-08","changedOn":"2026-11-22"},
  {"line":"CPL123","wbs":"P-1101.AMN","costElement":"RMC","version":"V0 original","planned":33600000,"status":"Active","createdBy":"A. Kapoor","createdOn":"2026-09-26","changedOn":"2026-11-30"},
  {"line":"CPL124","wbs":"P-1101.AMN","costElement":"Finishes","version":"V0 original","planned":26880000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-10-22","changedOn":"2026-11-27"},
  {"line":"CPL125","wbs":"P-1101.AMN","costElement":"MEP","version":"V0 original","planned":20160000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-11-12","changedOn":"2026-12-11"},
  {"line":"CPL126","wbs":"P-1102.P1","costElement":"Civil","version":"V0 original","planned":93600000,"status":"Active","createdBy":"H. Saxena","createdOn":"2026-08-08","changedOn":"2026-12-03"},
  {"line":"CPL127","wbs":"P-1102.P1","costElement":"Structure steel","version":"V0 original","planned":68640000,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-08-11","changedOn":"2026-11-16"},
  {"line":"CPL128","wbs":"P-1102.P1","costElement":"RMC","version":"V0 original","planned":62400000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-10-19","changedOn":"2026-12-10"},
  {"line":"CPL129","wbs":"P-1102.P1","costElement":"Finishes","version":"V0 original","planned":49920000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-07-25","changedOn":"2026-12-11"},
  {"line":"CPL130","wbs":"P-1102.P1","costElement":"MEP","version":"V0 original","planned":37440000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-10-09","changedOn":"2026-12-10"},
  {"line":"CPL131","wbs":"P-1102.P2","costElement":"Civil","version":"V0 original","planned":67800000,"status":"Active","createdBy":"A. Kapoor","createdOn":"2026-10-02","changedOn":"2026-11-28"},
  {"line":"CPL132","wbs":"P-1102.P2","costElement":"Structure steel","version":"V0 original","planned":49720000,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-09-27","changedOn":"2026-11-27"},
  {"line":"CPL133","wbs":"P-1102.P2","costElement":"RMC","version":"V0 original","planned":45200000,"status":"Active","createdBy":"R. Malhotra","createdOn":"2026-12-14","changedOn":"2026-11-23"},
  {"line":"CPL134","wbs":"P-1102.P2","costElement":"Finishes","version":"V0 original","planned":36160000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-07-25","changedOn":"2026-11-25"},
  {"line":"CPL135","wbs":"P-1102.P2","costElement":"MEP","version":"V0 original","planned":27120000,"status":"Active","createdBy":"T. Khanna","createdOn":"2026-12-07","changedOn":"2026-12-16"},
  {"line":"CPL136","wbs":"P-1301.EW","costElement":"Civil","version":"V0 original","planned":123000000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-09-09","changedOn":"2026-11-16"},
  {"line":"CPL137","wbs":"P-1301.EW","costElement":"Structure steel","version":"V0 original","planned":90200000,"status":"Active","createdBy":"N. Agarwal","createdOn":"2026-09-10","changedOn":"2026-11-23"},
  {"line":"CPL138","wbs":"P-1301.EW","costElement":"RMC","version":"V0 original","planned":82000000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-11-24","changedOn":"2026-12-14"},
  {"line":"CPL139","wbs":"P-1301.EW","costElement":"Finishes","version":"V0 original","planned":65600000,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-08-25","changedOn":"2026-12-08"},
  {"line":"CPL140","wbs":"P-1301.EW","costElement":"MEP","version":"V0 original","planned":49200000,"status":"Active","createdBy":"A. Kapoor","createdOn":"2026-11-24","changedOn":"2026-12-11"},
  {"line":"CPL141","wbs":"P-1301.PAV","costElement":"Civil","version":"V0 original","planned":294000000,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-12-13","changedOn":"2026-11-17"},
  {"line":"CPL142","wbs":"P-1301.PAV","costElement":"Structure steel","version":"V0 original","planned":215600000,"status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-14","changedOn":"2026-11-22"},
  {"line":"CPL143","wbs":"P-1301.PAV","costElement":"RMC","version":"V0 original","planned":196000000,"status":"Active","createdBy":"K. Rastogi","createdOn":"2026-07-21","changedOn":"2026-11-16"},
  {"line":"CPL144","wbs":"P-1301.PAV","costElement":"Finishes","version":"V0 original","planned":156800000,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-11-03","changedOn":"2026-11-25"},
  {"line":"CPL145","wbs":"P-1301.PAV","costElement":"MEP","version":"V0 original","planned":117600000,"status":"Active","createdBy":"M. Tandon","createdOn":"2026-08-05","changedOn":"2026-12-11"},
  {"line":"CPL146","wbs":"P-1301.STR","costElement":"Civil","version":"V0 original","planned":108000000,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-07-22","changedOn":"2026-11-25"},
  {"line":"CPL147","wbs":"P-1301.STR","costElement":"Structure steel","version":"V0 original","planned":79200000,"status":"Active","createdBy":"S. Srivastava","createdOn":"2026-10-08","changedOn":"2026-12-09"},
  {"line":"CPL148","wbs":"P-1301.STR","costElement":"RMC","version":"V0 original","planned":72000000,"status":"Active","createdBy":"A. Kapoor","createdOn":"2026-10-13","changedOn":"2026-11-23"},
  {"line":"CPL149","wbs":"P-1301.STR","costElement":"Finishes","version":"V0 original","planned":57600000,"status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-08-13","changedOn":"2026-12-05"},
  {"line":"CPL150","wbs":"P-1301.STR","costElement":"MEP","version":"V0 original","planned":43200000,"status":"Active","createdBy":"J. Bajpai","createdOn":"2026-10-06","changedOn":"2026-12-16"}
]
