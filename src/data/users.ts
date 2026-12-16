// Entity: Users — ADM01 - Users and roles. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface User {
  userId: string
  name: string
  role: string
  project: string
  eMail: string
  mobile: string
  approvalLimit: number
  lastLogin: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const usersMeta: EntityMeta = {"key":"users","file":"users","type":"User","title":"Users","module":"ADM","area":"ADM01 - Users and roles","idField":"userId","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"userId","label":"User ID","kind":"id","prefix":"U"},{"name":"name","label":"Name","kind":"person"},{"name":"role","label":"Role","kind":"pick","options":["Sales Manager","Pre-sales Executive","CRM Executive","Collections","Finance","Accounts Payable","Purchase","Site Engineer","QC Engineer","Project Manager","Leasing Manager","Legal","CFO"]},{"name":"project","label":"Project","kind":"plant"},{"name":"eMail","label":"E-mail","kind":"email"},{"name":"mobile","label":"Mobile","kind":"phone"},{"name":"approvalLimit","label":"Approval limit ₹","kind":"money"},{"name":"lastLogin","label":"Last login","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active","Locked"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const usersSpec: EntitySpec = {"userId":{"label":"User ID","required":true},"name":{"label":"Name","required":true},"role":{"label":"Role","required":true,"enum":["Sales Manager","Pre-sales Executive","CRM Executive","Collections","Finance","Accounts Payable","Purchase","Site Engineer","QC Engineer","Project Manager","Leasing Manager","Legal","CFO"]},"project":{"label":"Project"},"eMail":{"label":"E-mail","type":"email"},"mobile":{"label":"Mobile","type":"phone"},"approvalLimit":{"label":"Approval limit ₹","type":"money","min":0},"lastLogin":{"label":"Last login","type":"date"},"status":{"label":"Status","enum":["Active","Locked"]}}

export const usersRules: RuleSpec[] = [{"origin":"","id":"USERS-NUM","cls":"numbering","kind":"numbering","title":"Auto number User ID","logic":"Next number = highest U… + 1, gap-free","field":"userId","prefix":"U","start":1000},{"origin":"","id":"USERS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"USERS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active","Locked"],"title":"Status flow","logic":"Active → Locked"},{"origin":"","id":"USERS-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"","id":"USERS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from the BPML role of each activity: Superadmin only"},{"origin":"","id":"USERS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"USERS-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["userId"],"title":"Unique User ID","logic":"Duplicate keys are rejected"}]

export const usersRows: User[] = [
  {"userId":"U1001","name":"A. Kapoor","role":"Purchase","project":"1101","eMail":"a@example.in","mobile":"+91 9112138996","approvalLimit":6520006,"lastLogin":"2026-12-11","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-09-09","changedOn":"2026-11-20"},
  {"userId":"U1002","name":"V. Mehrotra","role":"Finance","project":"1102","eMail":"v@example.in","mobile":"+91 9215542813","approvalLimit":192576,"lastLogin":"2026-12-11","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-26","changedOn":"2026-12-16"},
  {"userId":"U1003","name":"N. Agarwal","role":"Collections","project":"1101","eMail":"n@example.in","mobile":"+91 9886533595","approvalLimit":6641560,"lastLogin":"2026-12-11","status":"Active","createdBy":"M. Tandon","createdOn":"2026-09-07","changedOn":"2026-12-13"},
  {"userId":"U1004","name":"K. Rastogi","role":"Purchase","project":"1102","eMail":"k@example.in","mobile":"+91 9108244571","approvalLimit":5415318,"lastLogin":"2026-12-13","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-08-02","changedOn":"2026-11-28"},
  {"userId":"U1005","name":"J. Bajpai","role":"QC Engineer","project":"1101","eMail":"j@example.in","mobile":"+91 9749143454","approvalLimit":2330407,"lastLogin":"2026-12-13","status":"Active","createdBy":"H. Saxena","createdOn":"2026-10-05","changedOn":"2026-11-17"},
  {"userId":"U1006","name":"H. Saxena","role":"Collections","project":"1102","eMail":"h@example.in","mobile":"+91 9403962254","approvalLimit":1673367,"lastLogin":"2026-12-12","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-07-27","changedOn":"2026-12-02"},
  {"userId":"U1007","name":"M. Tandon","role":"Sales Manager","project":"1101","eMail":"m@example.in","mobile":"+91 9347837525","approvalLimit":8957854,"lastLogin":"2026-12-13","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-11-21","changedOn":"2026-11-21"},
  {"userId":"U1008","name":"J. Bajpai","role":"Legal","project":"1102","eMail":"j@example.in","mobile":"+91 9575535523","approvalLimit":7207971,"lastLogin":"2026-12-14","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-09-19","changedOn":"2026-12-13"},
  {"userId":"U1009","name":"K. Rastogi","role":"Finance","project":"1102","eMail":"k@example.in","mobile":"+91 9268422041","approvalLimit":4746215,"lastLogin":"2026-12-11","status":"Active","createdBy":"K. Rastogi","createdOn":"2026-09-06","changedOn":"2026-11-24"},
  {"userId":"U1010","name":"S. Srivastava","role":"Accounts Payable","project":"1101","eMail":"s@example.in","mobile":"+91 9210875053","approvalLimit":6695949,"lastLogin":"2026-12-14","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-12-04","changedOn":"2026-12-04"},
  {"userId":"U1011","name":"S. Srivastava","role":"Sales Manager","project":"1101","eMail":"s@example.in","mobile":"+91 9730129928","approvalLimit":9998072,"lastLogin":"2026-12-14","status":"Locked","createdBy":"H. Saxena","createdOn":"2026-11-05","changedOn":"2026-11-30"},
  {"userId":"U1012","name":"J. Bajpai","role":"Finance","project":"1101","eMail":"j@example.in","mobile":"+91 9120739828","approvalLimit":9321380,"lastLogin":"2026-12-12","status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-09-11","changedOn":"2026-12-04"},
  {"userId":"U1013","name":"N. Agarwal","role":"Accounts Payable","project":"1101","eMail":"n@example.in","mobile":"+91 9967306833","approvalLimit":4571384,"lastLogin":"2026-12-12","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-11-07","changedOn":"2026-12-08"},
  {"userId":"U1014","name":"M. Tandon","role":"Legal","project":"1102","eMail":"m@example.in","mobile":"+91 9491262322","approvalLimit":6127966,"lastLogin":"2026-12-11","status":"Active","createdBy":"K. Rastogi","createdOn":"2026-12-04","changedOn":"2026-12-13"},
  {"userId":"U1015","name":"M. Tandon","role":"Leasing Manager","project":"1102","eMail":"m@example.in","mobile":"+91 9526111186","approvalLimit":686803,"lastLogin":"2026-12-16","status":"Locked","createdBy":"J. Bajpai","createdOn":"2026-11-30","changedOn":"2026-12-15"},
  {"userId":"U1016","name":"S. Srivastava","role":"Collections","project":"1101","eMail":"s@example.in","mobile":"+91 9200174652","approvalLimit":893879,"lastLogin":"2026-12-12","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-11-30","changedOn":"2026-12-07"},
  {"userId":"U1017","name":"D. Chauhan","role":"QC Engineer","project":"1102","eMail":"d@example.in","mobile":"+91 9509442324","approvalLimit":4449342,"lastLogin":"2026-12-13","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-08-16","changedOn":"2026-12-13"},
  {"userId":"U1018","name":"P. Iyer","role":"Sales Manager","project":"1102","eMail":"p@example.in","mobile":"+91 9504113069","approvalLimit":6816990,"lastLogin":"2026-12-14","status":"Locked","createdBy":"J. Bajpai","createdOn":"2026-09-16","changedOn":"2026-11-22"},
  {"userId":"U1019","name":"J. Bajpai","role":"Finance","project":"1102","eMail":"j@example.in","mobile":"+91 9674329643","approvalLimit":2663127,"lastLogin":"2026-12-16","status":"Active","createdBy":"M. Tandon","createdOn":"2026-09-22","changedOn":"2026-11-26"},
  {"userId":"U1020","name":"R. Malhotra","role":"Pre-sales Executive","project":"1101","eMail":"r@example.in","mobile":"+91 9948259089","approvalLimit":4814868,"lastLogin":"2026-12-16","status":"Active","createdBy":"T. Khanna","createdOn":"2026-09-28","changedOn":"2026-12-09"},
  {"userId":"U1021","name":"P. Iyer","role":"CFO","project":"1101","eMail":"p@example.in","mobile":"+91 9134661319","approvalLimit":5901147,"lastLogin":"2026-12-13","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-11-30","changedOn":"2026-11-22"},
  {"userId":"U1022","name":"T. Khanna","role":"Sales Manager","project":"1101","eMail":"t@example.in","mobile":"+91 9111601238","approvalLimit":6906993,"lastLogin":"2026-12-16","status":"Locked","createdBy":"T. Khanna","createdOn":"2026-09-18","changedOn":"2026-12-16"},
  {"userId":"U1023","name":"K. Rastogi","role":"Site Engineer","project":"1102","eMail":"k@example.in","mobile":"+91 9387866583","approvalLimit":8381240,"lastLogin":"2026-12-16","status":"Active","createdBy":"A. Kapoor","createdOn":"2026-09-30","changedOn":"2026-12-06"},
  {"userId":"U1024","name":"N. Agarwal","role":"CFO","project":"1102","eMail":"n@example.in","mobile":"+91 9793224167","approvalLimit":3486980,"lastLogin":"2026-12-12","status":"Locked","createdBy":"J. Bajpai","createdOn":"2026-12-15","changedOn":"2026-11-18"}
]
