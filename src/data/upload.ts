// Entity: Data migration / upload log — ADM04 - Data Migration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface DataMigrationUploadLog {
  upload: string
  object: string
  rows: number
  passed: number
  errors: number
  runBy: string
  runOn: string
  mode: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const uploadMeta: EntityMeta = {"key":"upload","file":"upload","type":"DataMigrationUploadLog","title":"Data migration / upload log","module":"ADM","area":"ADM04 - Data Migration","idField":"upload","master":false,"report":true,"transactional":false,"origins":[],"fields":[{"name":"upload","label":"Upload","kind":"id","prefix":"UP"},{"name":"object","label":"Object","kind":"text"},{"name":"rows","label":"Rows","kind":"qty"},{"name":"passed","label":"Passed","kind":"qty"},{"name":"errors","label":"Errors","kind":"qty"},{"name":"runBy","label":"Run by","kind":"person"},{"name":"runOn","label":"Run on","kind":"date"},{"name":"mode","label":"Mode","kind":"pick","options":["Test","Live"]},{"name":"status","label":"Status","kind":"st","options":["Posted","Tested"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const uploadSpec: EntitySpec = {"upload":{"label":"Upload","required":true},"object":{"label":"Object"},"rows":{"label":"Rows","type":"number","min":0},"passed":{"label":"Passed","type":"number","min":0},"errors":{"label":"Errors","type":"number","min":0},"runBy":{"label":"Run by"},"runOn":{"label":"Run on","type":"date"},"mode":{"label":"Mode","enum":["Test","Live"]},"status":{"label":"Status","enum":["Posted","Tested"]}}

export const uploadRules: RuleSpec[] = [{"origin":"","id":"UPLOAD-NUM","cls":"numbering","kind":"numbering","title":"Auto number Upload","logic":"Next number = highest UP… + 1, gap-free","field":"upload","prefix":"UP","start":200},{"origin":"","id":"UPLOAD-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"UPLOAD-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted","Tested"],"title":"Status flow","logic":"Posted → Tested"},{"origin":"","id":"UPLOAD-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"","id":"UPLOAD-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"","id":"UPLOAD-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"","id":"UPLOAD-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Superadmin only"},{"origin":"","id":"UPLOAD-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"UPLOAD-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["upload"],"title":"Unique Upload","logic":"Duplicate keys are rejected"}]

export const uploadRows: DataMigrationUploadLog[] = [
  {"upload":"UP201","object":"Unit master","rows":328,"passed":328,"errors":0,"runBy":"","runOn":"","mode":"Live","status":"Posted","createdBy":"T. Khanna","createdOn":"2026-09-10","changedOn":"2026-11-19"},
  {"upload":"UP202","object":"Bookings (sales orders)","rows":129,"passed":127,"errors":2,"runBy":"","runOn":"","mode":"Live","status":"Posted","createdBy":"H. Saxena","createdOn":"2026-09-14","changedOn":"2026-12-04"},
  {"upload":"UP203","object":"Land register (ONE WORLD)","rows":6,"passed":6,"errors":0,"runBy":"","runOn":"","mode":"Live","status":"Posted","createdBy":"N. Agarwal","createdOn":"2026-12-06","changedOn":"2026-11-16"},
  {"upload":"UP204","object":"Rental units (cutover: ABT 35, Mall 30)","rows":65,"passed":65,"errors":0,"runBy":"","runOn":"","mode":"Live","status":"Posted","createdBy":"A. Kapoor","createdOn":"2026-10-31","changedOn":"2026-12-02"},
  {"upload":"UP205","object":"Customer collections","rows":615,"passed":611,"errors":4,"runBy":"","runOn":"","mode":"Test","status":"Tested","createdBy":"T. Khanna","createdOn":"2026-10-29","changedOn":"2026-12-02"}
]
