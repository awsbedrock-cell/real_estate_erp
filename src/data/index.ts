// Entity registry — every entity file, in BPML order.
import type { EntityDef } from './types'
export type { EntityDef, EntityMeta, RuleSpec, FieldMeta, Row } from './types'
import { admCoMeta, admCoSpec, admCoRules, admCoRows } from './admCo'
import { plantMeta, plantSpec, plantRules, plantRows } from './plant'
import { usersMeta, usersSpec, usersRules, usersRows } from './users'
import { apmatrixMeta, apmatrixSpec, apmatrixRules, apmatrixRows } from './apmatrix'
import { numrangeMeta, numrangeSpec, numrangeRules, numrangeRows } from './numrange'
import { periodMeta, periodSpec, periodRules, periodRows } from './period'
import { uploadMeta, uploadSpec, uploadRules, uploadRows } from './upload'
import { intfMeta, intfSpec, intfRules, intfRows } from './intf'
import { channelMeta, channelSpec, channelRules, channelRows } from './channel'
import { leadMeta, leadSpec, leadRules, leadRows } from './lead'
import { visitMeta, visitSpec, visitRules, visitRows } from './visit'
import { oppMeta, oppSpec, oppRules, oppRows } from './opp'
import { ticketMeta, ticketSpec, ticketRules, ticketRows } from './ticket'
import { inspectMeta, inspectSpec, inspectRules, inspectRows } from './inspect'
import { feedbackMeta, feedbackSpec, feedbackRules, feedbackRows } from './feedback'
import { towerMeta, towerSpec, towerRules, towerRows } from './tower'
import { unitMeta, unitSpec, unitRules, unitRows } from './unit'
import { parkingMeta, parkingSpec, parkingRules, parkingRows } from './parking'
import { priceMeta, priceSpec, priceRules, priceRows } from './price'
import { payplanMeta, payplanSpec, payplanRules, payplanRows } from './payplan'
import { planlineMeta, planlineSpec, planlineRules, planlineRows } from './planline'
import { schemeMeta, schemeSpec, schemeRules, schemeRows } from './scheme'
import { brokerMeta, brokerSpec, brokerRules, brokerRows } from './broker'
import { custMeta, custSpec, custRules, custRows } from './cust'
import { bookingMeta, bookingSpec, bookingRules, bookingRows } from './booking'
import { demandMeta, demandSpec, demandRules, demandRows } from './demand'
import { rcptMeta, rcptSpec, rcptRules, rcptRows } from './rcpt'
import { interestMeta, interestSpec, interestRules, interestRows } from './interest'
import { dunningMeta, dunningSpec, dunningRules, dunningRows } from './dunning'
import { cancelMeta, cancelSpec, cancelRules, cancelRows } from './cancel'
import { chgMeta, chgSpec, chgRules, chgRows } from './chg'
import { loanMeta, loanSpec, loanRules, loanRows } from './loan'
import { cnoteMeta, cnoteSpec, cnoteRules, cnoteRows } from './cnote'
import { ocMeta, ocSpec, ocRules, ocRows } from './oc'
import { possessionMeta, possessionSpec, possessionRules, possessionRows } from './possession'
import { agreementMeta, agreementSpec, agreementRules, agreementRows } from './agreement'
import { brokerageMeta, brokerageSpec, brokerageRules, brokerageRows } from './brokerage'
import { scrapsoMeta, scrapsoSpec, scrapsoRules, scrapsoRows } from './scrapso'
import { infraconMeta, infraconSpec, infraconRules, infraconRows } from './infracon'
import { rabillMeta, rabillSpec, rabillRules, rabillRows } from './rabill'
import { eqrentMeta, eqrentSpec, eqrentRules, eqrentRows } from './eqrent'
import { fmcustMeta, fmcustSpec, fmcustRules, fmcustRows } from './fmcust'
import { camMeta, camSpec, camRules, camRows } from './cam'
import { meterMeta, meterSpec, meterRules, meterRows } from './meter'
import { bizentMeta, bizentSpec, bizentRules, bizentRows } from './bizent'
import { buildingMeta, buildingSpec, buildingRules, buildingRows } from './building'
import { rentobjMeta, rentobjSpec, rentobjRules, rentobjRows } from './rentobj'
import { tenantMeta, tenantSpec, tenantRules, tenantRows } from './tenant'
import { leaseMeta, leaseSpec, leaseRules, leaseRows } from './lease'
import { depositMeta, depositSpec, depositRules, depositRows } from './deposit'
import { possalesMeta, possalesSpec, possalesRules, possalesRows } from './possales'
import { rentinvMeta, rentinvSpec, rentinvRules, rentinvRows } from './rentinv'
import { noticeMeta, noticeSpec, noticeRules, noticeRows } from './notice'
import { hotelfcMeta, hotelfcSpec, hotelfcRules, hotelfcRows } from './hotelfc'
import { projMeta, projSpec, projRules, projRows } from './proj'
import { wbsMeta, wbsSpec, wbsRules, wbsRows } from './wbs'
import { activityMeta, activitySpec, activityRules, activityRows } from './activity'
import { milestoneMeta, milestoneSpec, milestoneRules, milestoneRows } from './milestone'
import { costplanMeta, costplanSpec, costplanRules, costplanRows } from './costplan'
import { budsupMeta, budsupSpec, budsupRules, budsupRows } from './budsup'
import { boqMeta, boqSpec, boqRules, boqRows } from './boq'
import { rfiMeta, rfiSpec, rfiRules, rfiRows } from './rfi'
import { dprMeta, dprSpec, dprRules, dprRows } from './dpr'
import { matMeta, matSpec, matRules, matRows } from './mat'
import { vendMeta, vendSpec, vendRules, vendRows } from './vend'
import { prMeta, prSpec, prRules, prRows } from './pr'
import { poMeta, poSpec, poRules, poRows } from './po'
import { gateMeta, gateSpec, gateRules, gateRows } from './gate'
import { grnMeta, grnSpec, grnRules, grnRows } from './grn'
import { stockMeta, stockSpec, stockRules, stockRows } from './stock'
import { lotMeta, lotSpec, lotRules, lotRows } from './lot'
import { checklistMeta, checklistSpec, checklistRules, checklistRows } from './checklist'
import { flocMeta, flocSpec, flocRules, flocRows } from './floc'
import { eqMeta, eqSpec, eqRules, eqRows } from './eq'
import { notifMeta, notifSpec, notifRules, notifRows } from './notif'
import { moMeta, moSpec, moRules, moRows } from './mo'
import { glMeta, glSpec, glRules, glRows } from './gl'
import { bankMeta, bankSpec, bankRules, bankRows } from './bank'
import { landMeta, landSpec, landRules, landRows } from './land'
import { landownerMeta, landownerSpec, landownerRules, landownerRows } from './landowner'
import { apinvMeta, apinvSpec, apinvRules, apinvRows } from './apinv'
import { payrunMeta, payrunSpec, payrunRules, payrunRows } from './payrun'
import { tds26Meta, tds26Spec, tds26Rules, tds26Rows } from './tds26'
import { gstcodeMeta, gstcodeSpec, gstcodeRules, gstcodeRows } from './gstcode'
import { revrecMeta, revrecSpec, revrecRules, revrecRows } from './revrec'
import { closeMeta, closeSpec, closeRules, closeRows } from './close'
import { bankstMeta, bankstSpec, bankstRules, bankstRows } from './bankst'
import { assetMeta, assetSpec, assetRules, assetRows } from './asset'
import { jvMeta, jvSpec, jvRules, jvRows } from './jv'
import { fsMeta, fsSpec, fsRules, fsRows } from './fs'

export const ENTITIES: Record<string, EntityDef> = {
  "adm_co": { meta: admCoMeta, spec: admCoSpec, rules: admCoRules, rows: admCoRows as unknown as EntityDef['rows'] },
  "plant": { meta: plantMeta, spec: plantSpec, rules: plantRules, rows: plantRows as unknown as EntityDef['rows'] },
  "users": { meta: usersMeta, spec: usersSpec, rules: usersRules, rows: usersRows as unknown as EntityDef['rows'] },
  "apmatrix": { meta: apmatrixMeta, spec: apmatrixSpec, rules: apmatrixRules, rows: apmatrixRows as unknown as EntityDef['rows'] },
  "numrange": { meta: numrangeMeta, spec: numrangeSpec, rules: numrangeRules, rows: numrangeRows as unknown as EntityDef['rows'] },
  "period": { meta: periodMeta, spec: periodSpec, rules: periodRules, rows: periodRows as unknown as EntityDef['rows'] },
  "upload": { meta: uploadMeta, spec: uploadSpec, rules: uploadRules, rows: uploadRows as unknown as EntityDef['rows'] },
  "intf": { meta: intfMeta, spec: intfSpec, rules: intfRules, rows: intfRows as unknown as EntityDef['rows'] },
  "channel": { meta: channelMeta, spec: channelSpec, rules: channelRules, rows: channelRows as unknown as EntityDef['rows'] },
  "lead": { meta: leadMeta, spec: leadSpec, rules: leadRules, rows: leadRows as unknown as EntityDef['rows'] },
  "visit": { meta: visitMeta, spec: visitSpec, rules: visitRules, rows: visitRows as unknown as EntityDef['rows'] },
  "opp": { meta: oppMeta, spec: oppSpec, rules: oppRules, rows: oppRows as unknown as EntityDef['rows'] },
  "ticket": { meta: ticketMeta, spec: ticketSpec, rules: ticketRules, rows: ticketRows as unknown as EntityDef['rows'] },
  "inspect": { meta: inspectMeta, spec: inspectSpec, rules: inspectRules, rows: inspectRows as unknown as EntityDef['rows'] },
  "feedback": { meta: feedbackMeta, spec: feedbackSpec, rules: feedbackRules, rows: feedbackRows as unknown as EntityDef['rows'] },
  "tower": { meta: towerMeta, spec: towerSpec, rules: towerRules, rows: towerRows as unknown as EntityDef['rows'] },
  "unit": { meta: unitMeta, spec: unitSpec, rules: unitRules, rows: unitRows as unknown as EntityDef['rows'] },
  "parking": { meta: parkingMeta, spec: parkingSpec, rules: parkingRules, rows: parkingRows as unknown as EntityDef['rows'] },
  "price": { meta: priceMeta, spec: priceSpec, rules: priceRules, rows: priceRows as unknown as EntityDef['rows'] },
  "payplan": { meta: payplanMeta, spec: payplanSpec, rules: payplanRules, rows: payplanRows as unknown as EntityDef['rows'] },
  "planline": { meta: planlineMeta, spec: planlineSpec, rules: planlineRules, rows: planlineRows as unknown as EntityDef['rows'] },
  "scheme": { meta: schemeMeta, spec: schemeSpec, rules: schemeRules, rows: schemeRows as unknown as EntityDef['rows'] },
  "broker": { meta: brokerMeta, spec: brokerSpec, rules: brokerRules, rows: brokerRows as unknown as EntityDef['rows'] },
  "cust": { meta: custMeta, spec: custSpec, rules: custRules, rows: custRows as unknown as EntityDef['rows'] },
  "booking": { meta: bookingMeta, spec: bookingSpec, rules: bookingRules, rows: bookingRows as unknown as EntityDef['rows'] },
  "demand": { meta: demandMeta, spec: demandSpec, rules: demandRules, rows: demandRows as unknown as EntityDef['rows'] },
  "rcpt": { meta: rcptMeta, spec: rcptSpec, rules: rcptRules, rows: rcptRows as unknown as EntityDef['rows'] },
  "interest": { meta: interestMeta, spec: interestSpec, rules: interestRules, rows: interestRows as unknown as EntityDef['rows'] },
  "dunning": { meta: dunningMeta, spec: dunningSpec, rules: dunningRules, rows: dunningRows as unknown as EntityDef['rows'] },
  "cancel": { meta: cancelMeta, spec: cancelSpec, rules: cancelRules, rows: cancelRows as unknown as EntityDef['rows'] },
  "chg": { meta: chgMeta, spec: chgSpec, rules: chgRules, rows: chgRows as unknown as EntityDef['rows'] },
  "loan": { meta: loanMeta, spec: loanSpec, rules: loanRules, rows: loanRows as unknown as EntityDef['rows'] },
  "cnote": { meta: cnoteMeta, spec: cnoteSpec, rules: cnoteRules, rows: cnoteRows as unknown as EntityDef['rows'] },
  "oc": { meta: ocMeta, spec: ocSpec, rules: ocRules, rows: ocRows as unknown as EntityDef['rows'] },
  "possession": { meta: possessionMeta, spec: possessionSpec, rules: possessionRules, rows: possessionRows as unknown as EntityDef['rows'] },
  "agreement": { meta: agreementMeta, spec: agreementSpec, rules: agreementRules, rows: agreementRows as unknown as EntityDef['rows'] },
  "brokerage": { meta: brokerageMeta, spec: brokerageSpec, rules: brokerageRules, rows: brokerageRows as unknown as EntityDef['rows'] },
  "scrapso": { meta: scrapsoMeta, spec: scrapsoSpec, rules: scrapsoRules, rows: scrapsoRows as unknown as EntityDef['rows'] },
  "infracon": { meta: infraconMeta, spec: infraconSpec, rules: infraconRules, rows: infraconRows as unknown as EntityDef['rows'] },
  "rabill": { meta: rabillMeta, spec: rabillSpec, rules: rabillRules, rows: rabillRows as unknown as EntityDef['rows'] },
  "eqrent": { meta: eqrentMeta, spec: eqrentSpec, rules: eqrentRules, rows: eqrentRows as unknown as EntityDef['rows'] },
  "fmcust": { meta: fmcustMeta, spec: fmcustSpec, rules: fmcustRules, rows: fmcustRows as unknown as EntityDef['rows'] },
  "cam": { meta: camMeta, spec: camSpec, rules: camRules, rows: camRows as unknown as EntityDef['rows'] },
  "meter": { meta: meterMeta, spec: meterSpec, rules: meterRules, rows: meterRows as unknown as EntityDef['rows'] },
  "bizent": { meta: bizentMeta, spec: bizentSpec, rules: bizentRules, rows: bizentRows as unknown as EntityDef['rows'] },
  "building": { meta: buildingMeta, spec: buildingSpec, rules: buildingRules, rows: buildingRows as unknown as EntityDef['rows'] },
  "rentobj": { meta: rentobjMeta, spec: rentobjSpec, rules: rentobjRules, rows: rentobjRows as unknown as EntityDef['rows'] },
  "tenant": { meta: tenantMeta, spec: tenantSpec, rules: tenantRules, rows: tenantRows as unknown as EntityDef['rows'] },
  "lease": { meta: leaseMeta, spec: leaseSpec, rules: leaseRules, rows: leaseRows as unknown as EntityDef['rows'] },
  "deposit": { meta: depositMeta, spec: depositSpec, rules: depositRules, rows: depositRows as unknown as EntityDef['rows'] },
  "possales": { meta: possalesMeta, spec: possalesSpec, rules: possalesRules, rows: possalesRows as unknown as EntityDef['rows'] },
  "rentinv": { meta: rentinvMeta, spec: rentinvSpec, rules: rentinvRules, rows: rentinvRows as unknown as EntityDef['rows'] },
  "notice": { meta: noticeMeta, spec: noticeSpec, rules: noticeRules, rows: noticeRows as unknown as EntityDef['rows'] },
  "hotelfc": { meta: hotelfcMeta, spec: hotelfcSpec, rules: hotelfcRules, rows: hotelfcRows as unknown as EntityDef['rows'] },
  "proj": { meta: projMeta, spec: projSpec, rules: projRules, rows: projRows as unknown as EntityDef['rows'] },
  "wbs": { meta: wbsMeta, spec: wbsSpec, rules: wbsRules, rows: wbsRows as unknown as EntityDef['rows'] },
  "activity": { meta: activityMeta, spec: activitySpec, rules: activityRules, rows: activityRows as unknown as EntityDef['rows'] },
  "milestone": { meta: milestoneMeta, spec: milestoneSpec, rules: milestoneRules, rows: milestoneRows as unknown as EntityDef['rows'] },
  "costplan": { meta: costplanMeta, spec: costplanSpec, rules: costplanRules, rows: costplanRows as unknown as EntityDef['rows'] },
  "budsup": { meta: budsupMeta, spec: budsupSpec, rules: budsupRules, rows: budsupRows as unknown as EntityDef['rows'] },
  "boq": { meta: boqMeta, spec: boqSpec, rules: boqRules, rows: boqRows as unknown as EntityDef['rows'] },
  "rfi": { meta: rfiMeta, spec: rfiSpec, rules: rfiRules, rows: rfiRows as unknown as EntityDef['rows'] },
  "dpr": { meta: dprMeta, spec: dprSpec, rules: dprRules, rows: dprRows as unknown as EntityDef['rows'] },
  "mat": { meta: matMeta, spec: matSpec, rules: matRules, rows: matRows as unknown as EntityDef['rows'] },
  "vend": { meta: vendMeta, spec: vendSpec, rules: vendRules, rows: vendRows as unknown as EntityDef['rows'] },
  "pr": { meta: prMeta, spec: prSpec, rules: prRules, rows: prRows as unknown as EntityDef['rows'] },
  "po": { meta: poMeta, spec: poSpec, rules: poRules, rows: poRows as unknown as EntityDef['rows'] },
  "gate": { meta: gateMeta, spec: gateSpec, rules: gateRules, rows: gateRows as unknown as EntityDef['rows'] },
  "grn": { meta: grnMeta, spec: grnSpec, rules: grnRules, rows: grnRows as unknown as EntityDef['rows'] },
  "stock": { meta: stockMeta, spec: stockSpec, rules: stockRules, rows: stockRows as unknown as EntityDef['rows'] },
  "lot": { meta: lotMeta, spec: lotSpec, rules: lotRules, rows: lotRows as unknown as EntityDef['rows'] },
  "checklist": { meta: checklistMeta, spec: checklistSpec, rules: checklistRules, rows: checklistRows as unknown as EntityDef['rows'] },
  "floc": { meta: flocMeta, spec: flocSpec, rules: flocRules, rows: flocRows as unknown as EntityDef['rows'] },
  "eq": { meta: eqMeta, spec: eqSpec, rules: eqRules, rows: eqRows as unknown as EntityDef['rows'] },
  "notif": { meta: notifMeta, spec: notifSpec, rules: notifRules, rows: notifRows as unknown as EntityDef['rows'] },
  "mo": { meta: moMeta, spec: moSpec, rules: moRules, rows: moRows as unknown as EntityDef['rows'] },
  "gl": { meta: glMeta, spec: glSpec, rules: glRules, rows: glRows as unknown as EntityDef['rows'] },
  "bank": { meta: bankMeta, spec: bankSpec, rules: bankRules, rows: bankRows as unknown as EntityDef['rows'] },
  "land": { meta: landMeta, spec: landSpec, rules: landRules, rows: landRows as unknown as EntityDef['rows'] },
  "landowner": { meta: landownerMeta, spec: landownerSpec, rules: landownerRules, rows: landownerRows as unknown as EntityDef['rows'] },
  "apinv": { meta: apinvMeta, spec: apinvSpec, rules: apinvRules, rows: apinvRows as unknown as EntityDef['rows'] },
  "payrun": { meta: payrunMeta, spec: payrunSpec, rules: payrunRules, rows: payrunRows as unknown as EntityDef['rows'] },
  "tds26": { meta: tds26Meta, spec: tds26Spec, rules: tds26Rules, rows: tds26Rows as unknown as EntityDef['rows'] },
  "gstcode": { meta: gstcodeMeta, spec: gstcodeSpec, rules: gstcodeRules, rows: gstcodeRows as unknown as EntityDef['rows'] },
  "revrec": { meta: revrecMeta, spec: revrecSpec, rules: revrecRules, rows: revrecRows as unknown as EntityDef['rows'] },
  "close": { meta: closeMeta, spec: closeSpec, rules: closeRules, rows: closeRows as unknown as EntityDef['rows'] },
  "bankst": { meta: bankstMeta, spec: bankstSpec, rules: bankstRules, rows: bankstRows as unknown as EntityDef['rows'] },
  "asset": { meta: assetMeta, spec: assetSpec, rules: assetRules, rows: assetRows as unknown as EntityDef['rows'] },
  "jv": { meta: jvMeta, spec: jvSpec, rules: jvRules, rows: jvRows as unknown as EntityDef['rows'] },
  "fs": { meta: fsMeta, spec: fsSpec, rules: fsRules, rows: fsRows as unknown as EntityDef['rows'] },
}

export const ENTITY_ORDER: string[] = ["adm_co","plant","users","apmatrix","numrange","period","upload","intf","channel","lead","visit","opp","ticket","inspect","feedback","tower","unit","parking","price","payplan","planline","scheme","broker","cust","booking","demand","rcpt","interest","dunning","cancel","chg","loan","cnote","oc","possession","agreement","brokerage","scrapso","infracon","rabill","eqrent","fmcust","cam","meter","bizent","building","rentobj","tenant","lease","deposit","possales","rentinv","notice","hotelfc","proj","wbs","activity","milestone","costplan","budsup","boq","rfi","dpr","mat","vend","pr","po","gate","grn","stock","lot","checklist","floc","eq","notif","mo","gl","bank","land","landowner","apinv","payrun","tds26","gstcode","revrec","close","bankst","asset","jv","fs"]
