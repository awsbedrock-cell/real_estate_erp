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
  {"userId":"U1001","name":"R. Malhotra","role":"Finance","project":"1101","eMail":"r@example.in","mobile":"+91 9342857922","approvalLimit":4480833,"lastLogin":"2026-12-15","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-19","changedOn":"2026-12-05"},
  {"userId":"U1002","name":"J. Bajpai","role":"Legal","project":"1102","eMail":"j@example.in","mobile":"+91 9760371672","approvalLimit":2389295,"lastLogin":"2026-12-15","status":"Locked","createdBy":"A. Kapoor","createdOn":"2026-09-03","changedOn":"2026-11-19"},
  {"userId":"U1003","name":"R. Malhotra","role":"CFO","project":"1101","eMail":"r@example.in","mobile":"+91 9650204693","approvalLimit":6298528,"lastLogin":"2026-12-16","status":"Active","createdBy":"M. Tandon","createdOn":"2026-11-18","changedOn":"2026-12-15"},
  {"userId":"U1004","name":"R. Malhotra","role":"QC Engineer","project":"1102","eMail":"r@example.in","mobile":"+91 9974859356","approvalLimit":1742517,"lastLogin":"2026-12-11","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-08-10","changedOn":"2026-11-16"},
  {"userId":"U1005","name":"K. Rastogi","role":"Finance","project":"1102","eMail":"k@example.in","mobile":"+91 9886317577","approvalLimit":6939033,"lastLogin":"2026-12-15","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-08-15","changedOn":"2026-12-01"},
  {"userId":"U1006","name":"V. Mehrotra","role":"Purchase","project":"1102","eMail":"v@example.in","mobile":"+91 9647613505","approvalLimit":4426897,"lastLogin":"2026-12-14","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-10-05","changedOn":"2026-12-15"},
  {"userId":"U1007","name":"V. Mehrotra","role":"CRM Executive","project":"1101","eMail":"v@example.in","mobile":"+91 9555769944","approvalLimit":8725564,"lastLogin":"2026-12-13","status":"Active","createdBy":"V. Mehrotra","createdOn":"2026-08-21","changedOn":"2026-12-11"},
  {"userId":"U1008","name":"H. Saxena","role":"Project Manager","project":"1101","eMail":"h@example.in","mobile":"+91 9392134249","approvalLimit":4613686,"lastLogin":"2026-12-13","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-09-28","changedOn":"2026-11-17"},
  {"userId":"U1009","name":"S. Srivastava","role":"QC Engineer","project":"1101","eMail":"s@example.in","mobile":"+91 9571322104","approvalLimit":2776835,"lastLogin":"2026-12-13","status":"Locked","createdBy":"S. Srivastava","createdOn":"2026-12-11","changedOn":"2026-11-28"},
  {"userId":"U1010","name":"M. Tandon","role":"Sales Manager","project":"1101","eMail":"m@example.in","mobile":"+91 9633206808","approvalLimit":7873876,"lastLogin":"2026-12-13","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-07-26","changedOn":"2026-11-27"},
  {"userId":"U1011","name":"P. Iyer","role":"Accounts Payable","project":"1101","eMail":"p@example.in","mobile":"+91 9982325575","approvalLimit":2746960,"lastLogin":"2026-12-12","status":"Active","createdBy":"N. Agarwal","createdOn":"2026-09-07","changedOn":"2026-11-26"},
  {"userId":"U1012","name":"H. Saxena","role":"Accounts Payable","project":"1102","eMail":"h@example.in","mobile":"+91 9167516597","approvalLimit":252948,"lastLogin":"2026-12-11","status":"Locked","createdBy":"P. Iyer","createdOn":"2026-11-30","changedOn":"2026-12-05"},
  {"userId":"U1013","name":"S. Srivastava","role":"Accounts Payable","project":"1102","eMail":"s@example.in","mobile":"+91 9183345014","approvalLimit":4595899,"lastLogin":"2026-12-14","status":"Locked","createdBy":"M. Tandon","createdOn":"2026-09-13","changedOn":"2026-12-12"},
  {"userId":"U1014","name":"N. Agarwal","role":"Purchase","project":"1102","eMail":"n@example.in","mobile":"+91 9289515115","approvalLimit":7049036,"lastLogin":"2026-12-12","status":"Active","createdBy":"S. Srivastava","createdOn":"2026-10-24","changedOn":"2026-12-08"},
  {"userId":"U1015","name":"M. Tandon","role":"Finance","project":"1102","eMail":"m@example.in","mobile":"+91 9159164919","approvalLimit":7258356,"lastLogin":"2026-12-12","status":"Active","createdBy":"T. Khanna","createdOn":"2026-08-24","changedOn":"2026-12-09"},
  {"userId":"U1016","name":"J. Bajpai","role":"CRM Executive","project":"1102","eMail":"j@example.in","mobile":"+91 9541899575","approvalLimit":1304499,"lastLogin":"2026-12-16","status":"Locked","createdBy":"A. Kapoor","createdOn":"2026-10-16","changedOn":"2026-11-27"},
  {"userId":"U1017","name":"R. Malhotra","role":"CFO","project":"1102","eMail":"r@example.in","mobile":"+91 9551538744","approvalLimit":3986356,"lastLogin":"2026-12-12","status":"Active","createdBy":"R. Malhotra","createdOn":"2026-09-23","changedOn":"2026-12-04"},
  {"userId":"U1018","name":"V. Mehrotra","role":"Collections","project":"1101","eMail":"v@example.in","mobile":"+91 9573703822","approvalLimit":1966136,"lastLogin":"2026-12-11","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-09-18","changedOn":"2026-11-16"},
  {"userId":"U1019","name":"N. Agarwal","role":"Finance","project":"1102","eMail":"n@example.in","mobile":"+91 9915488742","approvalLimit":7140790,"lastLogin":"2026-12-11","status":"Active","createdBy":"J. Bajpai","createdOn":"2026-09-02","changedOn":"2026-11-27"},
  {"userId":"U1020","name":"H. Saxena","role":"Finance","project":"1101","eMail":"h@example.in","mobile":"+91 9153047727","approvalLimit":7087321,"lastLogin":"2026-12-16","status":"Locked","createdBy":"P. Iyer","createdOn":"2026-11-12","changedOn":"2026-12-01"},
  {"userId":"U1021","name":"K. Rastogi","role":"Site Engineer","project":"1101","eMail":"k@example.in","mobile":"+91 9719971228","approvalLimit":2244449,"lastLogin":"2026-12-13","status":"Locked","createdBy":"D. Chauhan","createdOn":"2026-11-12","changedOn":"2026-12-06"},
  {"userId":"U1022","name":"M. Tandon","role":"CFO","project":"1102","eMail":"m@example.in","mobile":"+91 9191119802","approvalLimit":6496040,"lastLogin":"2026-12-12","status":"Locked","createdBy":"P. Iyer","createdOn":"2026-11-24","changedOn":"2026-11-27"},
  {"userId":"U1023","name":"J. Bajpai","role":"Legal","project":"1101","eMail":"j@example.in","mobile":"+91 9175698326","approvalLimit":4923877,"lastLogin":"2026-12-16","status":"Active","createdBy":"D. Chauhan","createdOn":"2026-09-01","changedOn":"2026-11-28"},
  {"userId":"U1024","name":"J. Bajpai","role":"Site Engineer","project":"1102","eMail":"j@example.in","mobile":"+91 9425360105","approvalLimit":71251,"lastLogin":"2026-12-13","status":"Locked","createdBy":"T. Khanna","createdOn":"2026-09-17","changedOn":"2026-12-01"}
]
