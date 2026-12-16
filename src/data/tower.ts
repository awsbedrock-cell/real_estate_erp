// Entity: Towers and phases — SD01 - Unit Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Tower {
  tower: string
  project: string
  floors: number
  unitsPerFloor: number
  configuration: string
  constructionStage: string
  lastSlabCastOn: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const towerMeta: EntityMeta = {"key":"tower","file":"tower","type":"Tower","title":"Towers and phases","module":"SD","area":"SD01 - Unit Sales","idField":"tower","master":true,"report":false,"transactional":false,"origins":["SD01A02-01","SD01A02-02","SD01A02-03","SD01A02-04","SD01A10-01","SD01A10-02","SD01C01-02"],"fields":[{"name":"tower","label":"Tower","kind":"text"},{"name":"project","label":"Project","kind":"plant"},{"name":"floors","label":"Floors","kind":"qty"},{"name":"unitsPerFloor","label":"Units per floor","kind":"qty"},{"name":"configuration","label":"Configuration","kind":"pick","options":["3 BHK + Study","4 BHK","Penthouse","Villa plot"]},{"name":"constructionStage","label":"Construction stage","kind":"pick","options":["Foundation","5th slab","10th slab","15th slab","20th slab","Top slab","Finishing","OC received"]},{"name":"lastSlabCastOn","label":"Last slab cast on","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const towerSpec: EntitySpec = {"tower":{"label":"Tower","required":true},"project":{"label":"Project","required":true},"floors":{"label":"Floors","type":"number","min":0},"unitsPerFloor":{"label":"Units per floor","type":"number","min":0},"configuration":{"label":"Configuration","enum":["3 BHK + Study","4 BHK","Penthouse","Villa plot"]},"constructionStage":{"label":"Construction stage","enum":["Foundation","5th slab","10th slab","15th slab","20th slab","Top slab","Finishing","OC received"]},"lastSlabCastOn":{"label":"Last slab cast on","type":"date"},"status":{"label":"Status","enum":["Active"]}}

export const towerRules: RuleSpec[] = [{"origin":"SD01A02-01","id":"TOWER-KEY","cls":"numbering","kind":"unique","title":"Tower is the key","logic":"Entered by user, must be unique","fields":["tower"]},{"origin":"SD01A02-01","id":"TOWER-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"SD01A02-01","id":"TOWER-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"SD01A02-01","id":"TOWER-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"SD01A02-01","id":"TOWER-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"SD01A02-01","id":"TOWER-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Unit master (inventory), Occupancy certificates, Revenue recognition (POC)"},{"origin":"SD01A02-01","id":"TOWER-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Sales Admin, Sales Head"},{"origin":"SD01A02-01","id":"TOWER-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"SD01A02-01","id":"TOWER-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["tower"],"title":"Unique Tower","logic":"Duplicate keys are rejected"}]

export const towerRows: Tower[] = [
  {"tower":"CR-A","project":"1101","floors":24,"unitsPerFloor":4,"configuration":"3 BHK + Study","constructionStage":"15th slab","lastSlabCastOn":"2026-12-07","status":"Active","createdBy":"M. Tandon","createdOn":"2026-10-25","changedOn":"2026-11-20"},
  {"tower":"CR-B","project":"1101","floors":24,"unitsPerFloor":4,"configuration":"4 BHK","constructionStage":"10th slab","lastSlabCastOn":"2026-12-10","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-08-11","changedOn":"2026-11-25"},
  {"tower":"CR-C","project":"1101","floors":24,"unitsPerFloor":4,"configuration":"4 BHK","constructionStage":"5th slab","lastSlabCastOn":"2026-12-04","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-11","changedOn":"2026-12-10"},
  {"tower":"AV-P1","project":"1102","floors":1,"unitsPerFloor":24,"configuration":"Villa plot","constructionStage":"OC received","lastSlabCastOn":"2026-08-18","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-10-22","changedOn":"2026-12-07"},
  {"tower":"AV-P2","project":"1102","floors":1,"unitsPerFloor":16,"configuration":"Villa plot","constructionStage":"Foundation","lastSlabCastOn":"2026-11-16","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-10-17","changedOn":"2026-11-21"}
]
