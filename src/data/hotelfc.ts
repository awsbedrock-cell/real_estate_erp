// Entity: Hotel forecast (business on books) — CM06 - Hotel Business. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface HotelForecast {
  forecast: string
  month: string
  roomsAvailable: number
  roomsOnBooks: number
  adr: number
  occupancy: number
  revpar: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const hotelfcMeta: EntityMeta = {"key":"hotelfc","file":"hotelfc","type":"HotelForecast","title":"Hotel forecast (business on books)","module":"CLM","area":"CM06 - Hotel Business","idField":"forecast","master":false,"report":true,"transactional":false,"origins":["CM06A01-01"],"fields":[{"name":"forecast","label":"Forecast","kind":"id","prefix":"HF"},{"name":"month","label":"Month","kind":"pick","options":["Jan-27","Feb-27","Mar-27"]},{"name":"roomsAvailable","label":"Rooms available","kind":"qty"},{"name":"roomsOnBooks","label":"Rooms on books","kind":"qty"},{"name":"adr","label":"ADR ₹","kind":"money"},{"name":"occupancy","label":"Occupancy %","kind":"pct"},{"name":"revpar","label":"RevPAR ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Uploaded"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const hotelfcSpec: EntitySpec = {"forecast":{"label":"Forecast","required":true},"month":{"label":"Month","required":true,"enum":["Jan-27","Feb-27","Mar-27"]},"roomsAvailable":{"label":"Rooms available","type":"number","min":0},"roomsOnBooks":{"label":"Rooms on books","type":"number","min":0},"adr":{"label":"ADR ₹","type":"money","min":0},"occupancy":{"label":"Occupancy %","type":"number","min":0,"max":100},"revpar":{"label":"RevPAR ₹","type":"money","min":0},"status":{"label":"Status","enum":["Uploaded"]}}

export const hotelfcRules: RuleSpec[] = [{"origin":"CM06A01-01","id":"HOTELFC-NUM","cls":"numbering","kind":"numbering","title":"Auto number Forecast","logic":"Next number = highest HF… + 1, gap-free","field":"forecast","prefix":"HF","start":100},{"origin":"CM06A01-01","id":"HOTELFC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CM06A01-01","id":"HOTELFC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Uploaded"],"title":"Status flow","logic":"Uploaded"},{"origin":"CM06A01-01","id":"HOTELFC-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CM06A01-01","id":"HOTELFC-CALC","cls":"computed / derived","kind":"compute","target":"revpar","expr":{"op":"div","args":[{"op":"mul","args":["adr","roomsOnBooks"]},"roomsAvailable"]},"title":"RevPAR ₹ calculated","logic":"Recalculated on every save"},{"origin":"CM06A01-01","id":"HOTELFC-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CM06A01-01","id":"HOTELFC-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CM06A01-01","id":"HOTELFC-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CM06A01-01","id":"HOTELFC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Hotel Finance"},{"origin":"CM06A01-01","id":"HOTELFC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CM06A01-01","id":"HOTELFC-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["forecast"],"title":"Unique Forecast","logic":"Duplicate keys are rejected"}]

export const hotelfcRows: HotelForecast[] = [
  {"forecast":"HF101","month":"Jan-27","roomsAvailable":3720,"roomsOnBooks":2640,"adr":12400,"occupancy":71,"revpar":8800,"status":"Uploaded","createdBy":"M. Tandon","createdOn":"2026-08-03","changedOn":"2026-11-22"},
  {"forecast":"HF102","month":"Feb-27","roomsAvailable":3720,"roomsOnBooks":2310,"adr":11800,"occupancy":62.1,"revpar":7327,"status":"Uploaded","createdBy":"R. Malhotra","createdOn":"2026-09-03","changedOn":"2026-11-22"},
  {"forecast":"HF103","month":"Mar-27","roomsAvailable":3720,"roomsOnBooks":2890,"adr":13250,"occupancy":77.7,"revpar":10294,"status":"Uploaded","createdBy":"H. Saxena","createdOn":"2026-07-20","changedOn":"2026-12-15"}
]
