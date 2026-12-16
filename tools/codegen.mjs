// Generates src/data/<entity>.ts (typed model + spec + rules + rows) from tools/state.json.
import fs from 'node:fs'
const S = JSON.parse(fs.readFileSync(new URL('./state.json', import.meta.url)))
const OUT = new URL('../src/data/', import.meta.url).pathname
const camel = k => { let c = k.replace(/_([a-z0-9])/g, (_, x) => x.toUpperCase()); if (/^\d/.test(c)) c = 'n' + c; return c }
const FILE = {}
const fileOf = k => FILE[k] || camel(k)
const pascal = s => s.replace(/\(.*?\)/g, '').replace(/[^A-Za-z0-9 ]+/g, ' ').trim().split(/\s+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join('')
const singular = t => { const w = t.replace(/\(.*?\)/g, '').trim(); const p = w.split(' '); let l = p.pop(); if (/ies$/.test(l)) l = l.slice(0, -3) + 'y'; else if (/(ches|shes|sses|xes)$/.test(l)) l = l.slice(0, -2); else if (/s$/.test(l) && !/ss$/.test(l)) l = l.slice(0, -1); return [...p, l].join(' ') }
const NAMEFIX = { adm_co: 'CompanyCode', plant: 'Project', users: 'User', apmatrix: 'ApprovalRule', numrange: 'NumberRange', period: 'PostingPeriod', intf: 'InterfaceMessage', channel: 'LeadSource', lead: 'Lead', visit: 'SiteVisit', opp: 'Opportunity', ticket: 'Ticket', inspect: 'PrePossessionInspection', feedback: 'CustomerFeedback',
  tower: 'Tower', unit: 'Unit', parking: 'ParkingSlot', price: 'PriceCondition', payplan: 'PaymentPlan', planline: 'PaymentPlanMilestone', scheme: 'Scheme', broker: 'ChannelPartner', cust: 'Customer', booking: 'Booking', demand: 'MilestoneInvoice', rcpt: 'Receipt', interest: 'DelayInterest', dunning: 'DunningNotice', cancel: 'Cancellation', chg: 'ChangeRequest', loan: 'HomeLoan', cnote: 'CreditDebitNote', oc: 'OccupancyCertificate', possession: 'Possession', agreement: 'Agreement', brokerage: 'Brokerage',
  scrapso: 'MaterialSale', infracon: 'InfraContract', rabill: 'RaBill', eqrent: 'EquipmentRental', fmcust: 'FacilityCustomer', cam: 'FacilityInvoice', meter: 'MeterReading', bizent: 'BusinessEntity', building: 'Building', rentobj: 'RentalUnit', tenant: 'Tenant', lease: 'Lease', deposit: 'SecurityDeposit', possales: 'TenantSales', rentinv: 'RentInvoice', notice: 'LeaseNotice', hotelfc: 'HotelForecast',
  proj: 'ProjectDefinition', wbs: 'WbsElement', activity: 'NetworkActivity', milestone: 'ProjectMilestone', costplan: 'CostPlanLine', budsup: 'BudgetSupplement', boq: 'BoqItem', rfi: 'InspectionRequest', dpr: 'DailyProgress', mat: 'Material', vend: 'Vendor', pr: 'PurchaseRequisition', po: 'PurchaseOrder', gate: 'GateEntry', grn: 'GoodsReceipt', stock: 'StockItem', lot: 'InspectionLot', checklist: 'Checklist',
  floc: 'FunctionalLocation', eq: 'Equipment', notif: 'Notification', mo: 'MaintenanceOrder', gl: 'GlAccount', bank: 'BankAccount', land: 'LandParcel', landowner: 'LandOwner', apinv: 'VendorInvoice', payrun: 'PaymentRun', tds26: 'TdsReconLine', gstcode: 'GstCodeCheck', revrec: 'RevenueRecognition', close: 'CloseTask', bankst: 'BankStatementLine', asset: 'Asset', jv: 'JournalVoucher', fs: 'StatementLine' }
const typeName = t => NAMEFIX[t.key] || pascal(singular(t.title))
// rule → entity mapping
const HERO_TABLE = { approvals: 'booking', upload: 'booking', print: 'demand', fin: 'fs', walker: 'booking', home: 'booking', overview: 'booking', tax: 'tds26' }
const heroTables = h => Object.keys(S.HERO_OF).filter(k => S.HERO_OF[k] === h)
const entityOfL5 = code => { const t = S.L5MAP[code]; if (!t) return null; if (!t.startsWith('h-')) return t; const h = t.slice(2); return heroTables(h)[0] || HERO_TABLE[h] || null }
const originsOf = key => Object.keys(S.L5MAP).filter(c => { const t = S.L5MAP[c]; return t === key || (t.startsWith('h-') && S.HERO_OF[key] === t.slice(2)) })
// manual computes (field names in camel); dropped if the field is missing
const E = (op, ...args) => ({ op, args })
const COMPUTE = { demand: ['balance', E('sub', 'total', 'received')], booking: ['totalConsideration', E('add', 'agreementValue', 'gst')], tds26: ['difference', E('sub', 'booksTds', 'n26as16bTds')], apinv: ['netPayable', E('sub', E('add', 'taxable', 'gst'), 'tds', 'retention', 'advanceRecovery')],
  rentinv: ['total', E('add', 'rent', 'turnoverRent', 'cam', 'electricity', 'gst')], meter: ['units', E('sub', 'current', 'previous')], eqrent: ['amount', E('mul', 'ratePerDay', 'days')], po: ['value', E('mul', 'qty', 'rate')], hotelfc: ['revpar', E('div', E('mul', 'adr', 'roomsOnBooks'), 'roomsAvailable')], rabill: ['netReceivable', E('sub', E('add', 'certified', 'gst'), 'retention', 'advanceRecovery')] }
const MASTERS = new Set(['gl', 'vend', 'bank', 'cust', 'tower', 'unit', 'parking', 'price', 'payplan', 'planline', 'scheme', 'broker', 'channel', 'mat', 'bizent', 'building', 'rentobj', 'tenant', 'floc', 'eq', 'fmcust', 'proj', 'wbs', 'activity', 'milestone', 'costplan', 'boq'])
const isMaster = t => MASTERS.has(t.key) || /Organisation|Configuration|Users|Interfaces/.test(t.l2)
const isReport = t => /report|register|tracker|monitor| log$|statement|Profit and loss|checklist|forecast|reconciliation|recognition|checks at|Site stock|turnover|feedback|POS/i.test(t.title)
const LEDGER = new Set(['demand', 'rcpt', 'interest', 'cancel', 'cnote', 'brokerage', 'rabill', 'cam', 'rentinv', 'deposit', 'apinv', 'payrun', 'jv', 'bankst', 'land', 'grn', 'mo', 'revrec', 'scrapso', 'eqrent'])
// action guards per entity: [ruleId, action, check, field?, params?] — executed by workbenches through lib/rules.ts
const ACTION_RULES = {
  unit: [['R-SD-01', 'hold', 'holdAllowed', null, { maxHours: 48 }], ['R-CR-10', 'book', 'unitAvailable']],
  booking: [['R-CR-10', 'book', 'unitAvailable'], ['R-SD-21', 'book', 'oneActiveBooking'], ['R-SD-03', 'book', 'discountAuthority', null, { managerPct: 1, headPct: 3 }], ['R-SD-20', 'book', 'buyerPan'], ['R-SD-05', 'demand', 'reraTenPercent', null, { maxPct: 10 }], ['R-SD-04', 'quote', 'gstRate', null, { residentialPct: 5, affordablePct: 1, villaPct: 3.6 }]],
  demand: [['R-SD-06', 'invoice', 'milestoneSequence'], ['R-SD-05', 'invoice', 'reraTenPercent', null, { maxPct: 10 }], ['R-SD-07', 'invoice', 'stageQcApproved']],
  rcpt: [['R-FI-18', 'post', 'customerIdentified'], ['R-SD-08', 'post', 'tds194ia', null, { ratePct: 1, threshold: 5000000 }], ['R-SD-09', 'post', 'escrowSplit', null, { pct: 70 }]],
  interest: [['R-SD-11', 'waive', 'waiverAuthority', null, { headLimit: 100000 }], ['R-SD-11', 'waive', 'makerChecker']],
  dunning: [['R-SD-12', 'escalate', 'dunningLevel', null, { l1: 7, l2: 30, l3: 60, l4: 90 }], ['R-SD-12', 'approve', 'makerChecker']],
  cancel: [['R-SD-13', 'approve', 'makerChecker'], ['R-SD-14', 'approve', 'refundNotNegative']],
  chg: [['R-SD-15', 'approve', 'areaConsent', null, { consentPct: 3 }], ['R-SD-16', 'approve', 'transferNoDues']],
  brokerage: [['R-SD-17', 'pay', 'brokerageThreshold', null, { pct: 20 }]],
  possession: [['R-SD-18', 'offer', 'ocReceived'], ['R-SD-19', 'handover', 'handoverChecklist']],
  lead: [['R-CR-01', 'save', 'uniqueMobile', 'mobile'], ['R-CR-04', 'advance', 'prospectFields'], ['R-CR-03', 'flag', 'firstContactSla', null, { minutes: 15 }], ['R-CR-11', 'flag', 'dormancy', null, { days: 60 }], ['R-CR-09', 'save', 'channelConflict', null, { days: 90 }], ['R-CR-07', 'flag', 'futureProspect', null, { days: 30 }]],
  ticket: [['R-CR-12', 'flag', 'ticketSla', null, { p1: 24, p2: 48, p3: 72 }]],
  meter: [['R-SD-23', 'save', 'meterSanity', 'current', { factor: 3 }]],
  cam: [['R-SD-22', 'bill', 'facilityGst', null, { threshold: 7500, ratePct: 18 }], ['R-SD-23', 'release', 'noSuspectReading']],
  lease: [['R-CL-03', 'bill', 'posSalesPresent'], ['R-CL-05', 'notice', 'lockInRespected'], ['R-CL-06', 'handover', 'depositReceived'], ['R-CL-07', 'save', 'oneLeasePerUnit'], ['R-CL-02', 'bill', 'escalationDue', null, { pct: 15, years: 3 }]],
  rentinv: [['R-CL-04', 'flag', 'rentOverdue', null, { ratePct: 18 }]],
  rabill: [['R-SD-26', 'certify', 'certifiedWithinSubmitted']],
  boq: [['R-SD-26', 'save', 'executedWithinContract', 'executedQty']],
  wbs: [['R-PS-01', 'commit', 'withinBudget', null, { warnPct: 90 }]],
  budsup: [['R-PS-02', 'approve', 'makerChecker']],
  rfi: [['R-PS-04', 'save', 'rfiWithinBoq', 'qty']],
  pr: [['R-MM-01', 'release', 'prApprover', null, { managerLimit: 2500000 }]],
  po: [['R-MM-02', 'save', 'sameProjectLines', 'project'], ['R-MM-03', 'release', 'poReleaseLevel', null, { l1: 2500000, l2: 20000000 }], ['R-PS-01', 'release', 'budgetForPo', null, { warnPct: 90 }]],
  grn: [['R-MM-04', 'post', 'gateEntryOpen'], ['R-MM-06', 'post', 'challanUnique'], ['R-MM-05', 'post', 'postingDateAllowed', null, { backDays: 3 }]],
  lot: [['R-QM-01', 'decide', 'approvalChain'], ['R-QM-03', 'decide', 'deviationRemark'], ['R-QM-04', 'flag', 'approvalSla', null, { hours: 48 }]],
  checklist: [['R-QM-05', 'submit', 'checklistComplete'], ['R-QM-05', 'approve', 'makerChecker']],
  vend: [['R-FI-01', 'save', 'gstinContainsPan', 'gstin'], ['R-FI-02', 'save', 'udyamForMsme', 'udyamNo']],
  tenant: [['R-FI-01', 'save', 'gstinContainsPan', 'gstin']],
  apinv: [['R-FI-04', 'post', 'threeWayMatch', null, { tolPct: 1 }], ['R-FI-05', 'post', 'gstCodeByState'], ['R-FI-10', 'pay', 'vendorNotBlocked'], ['R-FI-10', 'pay', 'invoiceNotBlocked'], ['R-FI-03', 'pay', 'bankVerified'], ['R-FI-08', 'propose', 'msmePriority', null, { days: 45, windowDays: 7 }]],
  payrun: [['R-FI-09', 'approve', 'makerChecker'], ['R-FI-09', 'approve', 'approverByAmount', null, { cfoAbove: 5000000 }]],
  land: [['R-FI-11', 'pay', 'legalApproved'], ['R-FI-11', 'pay', 'ownersMatched'], ['R-FI-12', 'pay', 'sharesTotal100'], ['R-FI-13', 'approve', 'makerChecker']],
  fs: [['R-FI-17', 'closePeriod', 'closeTasksDone']],
  revrec: [['R-FI-15', 'post', 'pocThreshold', null, { minPoc: 25, minRealisedPct: 10 }]],
}
// formulas the workbenches compute (target ← expression), evaluated in order. Constants live here, not in screens.
const X = (op, ...args) => ({ op, args })
const FORMULAS = {
  booking: [['R-SD-02', 'basic', X('mul', 'superArea', 'bsp'), 'Basic = super area × BSP'],
    ['R-SD-02', 'plc', X('add', X('mul', 'superArea', 'plcRate'), X('mul', 'superArea', 50, X('max', 0, X('sub', 'floor', 4)))), 'PLC = super area × facing PLC + super area × ₹50 × (floor − 4)'],
    ['R-SD-02', 'parking', X('mul', 'slots', 600000), 'Parking = covered slots × ₹6,00,000'],
    ['R-SD-02', 'other', X('mul', 'withClub', 500000), 'Club ₹3,50,000 + power back-up ₹1,50,000 (towers)'],
    ['R-SD-03', 'discount', X('add', X('div', X('mul', 'basic', 'discountPct'), 100), X('mul', 'superArea', 'schemePerSqft')), 'Discount = basic × discount % + scheme ₹/sq.ft. × super area'],
    ['R-SD-02', 'agreementValue', X('sub', X('add', 'basic', 'plc', 'parking', 'other'), 'discount'), 'Agreement value = basic + PLC + parking + other − discount'],
    ['R-SD-04', 'gst', X('div', X('mul', 'agreementValue', 'gstPct'), 100), 'GST = agreement value × GST % (5% towers, 3.6% villas)'],
    ['R-SD-02', 'ifms', X('mul', 'superArea', 150), 'IFMS = ₹150 × super area (at possession, no GST)'],
    ['R-SD-02', 'total', X('add', 'agreementValue', 'gst'), 'Total consideration = agreement value + GST'],
    ['R-SD-05', 'bookingAmount', X('div', X('mul', 'agreementValue', 10), 100), 'Booking amount = 10% of agreement value (RERA cap before agreement)']],
  interest: [['R-SD-10', 'interest', X('div', X('mul', 'principal', 12, 'days'), 36500), 'Interest = overdue (ex-GST) × 12% × days ÷ 365'], ['R-SD-10', 'gstOnInterest', X('div', X('mul', 'interest', 18), 100), 'GST on interest = 18%']],
  rcpt: [['R-SD-08', 'tds', X('div', X('mul', 'exGst', 1), 100), 'TDS 194IA = 1% of the ex-GST amount (consideration ≥ ₹50 lakh)'], ['R-SD-09', 'escrow', X('div', X('mul', 'net', 70), 100), 'Escrow = 70% of the amount received']],
  cancel: [['R-SD-13', 'forfeiture', X('div', X('mul', 'agreementValue', 10), 100), 'Forfeiture = 10% of agreement value'], ['R-SD-13', 'refund', X('max', 0, X('sub', 'received', 'forfeiture', 'brokerage', 'interest')), 'Refund = received − forfeiture − brokerage − interest (not below 0)']],
  chg: [['R-SD-15', 'newValue', X('mul', 'newArea', 'rate'), 'New basic = new super area × agreed rate'], ['R-SD-15', 'delta', X('sub', 'newValue', 'oldValue'), 'Value impact = new − old'], ['R-SD-15', 'changePct', X('div', X('mul', X('sub', 'newArea', 'oldArea'), 100), 'oldArea'), 'Area change %']],
  cam: [['R-SD-22', 'cam', X('mul', 'area', 4.25), 'CAM = ₹4.25 × area'], ['R-SD-22', 'eb', X('mul', 'ebUnits', 8.5), 'Electricity = units × ₹8.50 (no GST)'], ['R-SD-22', 'dg', X('mul', 'dgUnits', 24), 'DG = units × ₹24 (no GST)'], ['R-SD-24', 'lpf', X('div', X('mul', 'overdue', 18, 'daysLate'), 36500), 'Late payment interest = overdue × 18% × days ÷ 365']],
  lease: [['R-CL-01', 'mgRent', X('mul', 'area', 'mgRate'), 'MG rent = area × MG rate'], ['R-CL-01', 'share', X('div', X('mul', 'sales', 'prs'), 100), 'Revenue share = sales × share %'], ['R-CL-04', 'delayInterest', X('div', X('mul', 'overdue', 18, 'daysLate'), 36500), 'Delayed interest = overdue × 18% × days ÷ 365']],
  rabill: [['R-SD-25', 'retention', X('div', X('mul', 'certified', 5), 100), 'Retention 5%'], ['R-SD-25', 'advanceRecovery', X('div', X('mul', 'certified', 10), 100), 'Mobilisation advance recovery 10%'], ['R-SD-25', 'gst', X('div', X('mul', 'certified', 18), 100), 'GST 18% on certified'], ['R-SD-25', 'net', X('sub', X('add', 'certified', 'gst'), 'retention', 'advanceRecovery'), 'Net = certified + GST − retention − advance recovery']],
  apinv: [['R-FI-06', 'retention', X('div', X('mul', 'taxable', 'isRa', 5), 100), 'Retention 5% on RA bills'], ['R-FI-06', 'advance', X('div', X('mul', 'taxable', 'isRa', 10), 100), 'Mobilisation advance recovery 10%'], ['R-FI-06', 'tds', X('div', X('mul', 'taxable', 'tdsPct'), 100), 'TDS 194C 2% (company) / 1% (individual); 194Q 0.1% above ₹50 lakh'], ['R-FI-06', 'net', X('sub', X('add', 'taxable', 'gst'), 'tds', 'retention', 'advance'), 'Net payable']],
  rfi: [['R-PS-04', 'qty', X('mul', 'no', 'l', 'b', 'h'), 'Qty = No × L × B × H']],
  revrec: [['R-FI-15', 'poc', X('div', X('mul', 'costIncurred', 100), 'estimatedCost'), 'POC % = cost incurred ÷ estimated cost'], ['R-FI-15', 'revenue', X('div', X('mul', 'eligibleValue', 'poc'), 100), 'Revenue to date = POC × eligible sold value']],
  proj: [['R-PS-03', 'costPerSqft', X('div', 'cost', 'area'), 'Cost per sq.ft. = cost ÷ area']],
}
// optional fields written at runtime by the workbenches
const EXTRA = { lead: ['merged?: string[]'], unit: ['heldBy?: string'], booking: ['offerNo?: string'], demand: ['ackNo?: string'], checklist: ['answers?: string[]'] }
const q = v => JSON.stringify(v)
const reg = [], audit = {}
for (const key of S.ORDER) {
  const t = S.TABLES[key]; const rows = S.DB[key] || []; const fields = t.fields
  const seen = new Set()
  const F = fields.map(f => { let name = camel(f.k); if (seen.has(name)) name += f.t === 'money' ? 'Amount' : 'Round'; seen.add(name); return { ...f, name } })
  const data = rows.map(r => Object.fromEntries(F.map(f => [f.name, r[f.k] ?? null])))
  const idF = F[0]; const st = F.find(f => f.t === 'st')
  // TS types
  const tsType = f => { const vals = data.map(r => r[f.name]); const hasNull = vals.some(v => v === null || v === undefined); const nonNull = vals.filter(v => v !== null && v !== undefined); const allNum = nonNull.length ? nonNull.every(v => typeof v === 'number') : ['money', 'qty', 'num', 'pct'].includes(f.t); return (allNum ? 'number' : 'string') + (hasNull ? ' | null' : '') }
  const TN = typeName(t)
  // spec
  const spec = {}
  for (const f of F) { if (f.aud) continue; const vals = data.map(r => r[f.name]).filter(v => v !== null && v !== undefined && v !== ''); const neg = vals.some(v => typeof v === 'number' && v < 0)
    const s = { label: f.l }; if (f.req) s.required = true
    if (f.t === 'gstin') s.type = 'gstin'; else if (f.t === 'pan') s.type = 'pan'; else if (f.t === 'email') s.type = 'email'; else if (f.t === 'phone') s.type = 'phone'; else if (f.t === 'date') s.type = 'date'
    else if (f.t === 'money') { if (neg || vals.some(v => typeof v === 'number' && Math.round(v * 100) !== v * 100)) { s.type = 'number' } else s.type = 'money'; if (!neg) s.min = 0 }
    else if (['qty', 'num'].includes(f.t)) { s.type = 'number'; if (!neg) s.min = 0 } else if (f.t === 'pct') { s.type = 'number'; if (!neg) { s.min = 0; s.max = 100 } }
    else if ((f.t === 'pick' || f.t === 'st') && f.a) { const opts = [...new Set([...f.a.split(','), ...vals.map(String)])]; s.enum = opts } else if (f.t === 'bool') s.enum = ['Yes', 'No']
    spec[f.name] = s }
  // rules
  const R = []; const origins = originsOf(key); const org = origins[0] || ''
  const add = (o) => R.push({ origin: org, ...o })
  const biz = S.RULES.filter(r => entityOfL5(r.o) === key)
  const acts = (ACTION_RULES[key] || [])
  for (const r of biz) { const a = acts.filter(x => x[0] === r.id); if (a.length) a.forEach(x => add({ id: r.id, cls: r.c, kind: 'guard', title: r.t, logic: r.logic, origin: r.o, on: x[1], check: x[2], ...(x[3] ? { field: x[3] } : {}), ...(x[4] ? { params: x[4] } : {}) })); else add({ id: r.id, cls: r.c, kind: 'policy', title: r.t, logic: r.logic, origin: r.o }) }
  for (const x of acts) if (!biz.some(r => r.id === x[0])) { const r = S.RULES.find(y => y.id === x[0]); add({ id: x[0], cls: r ? r.c : 'field validation', kind: 'guard', title: r ? r.t : x[2], logic: r ? r.logic : '', origin: r ? r.o : org, on: x[1], check: x[2], ...(x[3] ? { field: x[3] } : {}), ...(x[4] ? { params: x[4] } : {}) }) }
  for (const [id, target, expr, logic] of FORMULAS[key] || []) { const r = S.RULES.find(y => y.id === id); add({ id, cls: 'computed / derived', kind: 'formula', target, expr, title: r ? r.t : target, logic, origin: r ? r.o : org }) }
  const K = key.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (idF.t === 'id') { const [p, b] = idF.a.split(':'); add({ id: `${K}-NUM`, cls: 'numbering', kind: 'numbering', title: `Auto number ${idF.l}`, logic: `Next number = highest ${p}… + 1, gap-free`, field: idF.name, prefix: p, start: +b || 1000 }) }
  else if (isMaster(t)) add({ id: `${K}-KEY`, cls: 'numbering', kind: 'unique', title: `${idF.l} is the key`, logic: 'Entered by user, must be unique', fields: [idF.name] })
  if (Object.values(spec).some(s => s.required || s.type || s.enum)) add({ id: `${K}-SPEC`, cls: 'field validation', kind: 'spec', title: 'Field formats and mandatory fields', logic: 'Every field checked against the entity spec (lib/validation.ts) on save' })
  const vf = F.find(f => /validFrom|fromDate|start|^from$|plannedStart|appliedOn/i.test(f.name) && f.t === 'date'), vt = F.find(f => /validTo|toDate|endDate|^to$|^finish$|plannedFinish|receivedOn/i.test(f.name) && f.t === 'date')
  if (vf && vt) add({ id: `${K}-DATES`, cls: 'field validation', kind: 'guard', on: 'save', check: 'dateOrder', field: vf.name, other: vt.name, title: `${vt.l} not before ${vf.l}`, logic: `${vt.l} ≥ ${vf.l}` })
  if (st) add({ id: `${K}-FLOW`, cls: 'status flow', kind: 'flow', field: st.name, states: spec[st.name].enum, title: 'Status flow', logic: spec[st.name].enum.join(' → ') })
  const fin = st && /Approved|Released|Posted|Accepted|Settled/.test(st.a); const appr = F.find(f => /approval|release|maker|checker|usageDecision|psw/i.test(f.name))
  if (appr || fin) add({ id: `${K}-MC`, cls: 'completeness / maker-checker', kind: 'guard', on: 'approve', check: 'makerChecker', title: 'Creator cannot approve', logic: 'The user who created the record cannot set it to an approved / posted state' })
  else if (Object.values(spec).some(s => s.required)) add({ id: `${K}-REQ`, cls: 'completeness / maker-checker', kind: 'spec', title: 'Complete before save', logic: 'All mandatory fields filled before save' })
  const c = COMPUTE[key]; if (c && F.some(f => f.name === c[0])) add({ id: `${K}-CALC`, cls: 'computed / derived', kind: 'compute', target: c[0], expr: c[1], title: `${F.find(f => f.name === c[0]).l} calculated`, logic: 'Recalculated on every save' })
  if (st && !isMaster(t)) add({ id: `${K}-AGE`, cls: 'computed / derived', kind: 'compute', target: 'daysInStatus', expr: { op: 'daysSince', args: ['changedOn'] }, title: 'Days in current status', logic: 'Today − changed on' })
  const refs = F.filter(f => f.t === 'ref')
  if (refs.length && st) add({ id: `${K}-XREF`, cls: 'cross-entity effects', kind: 'effect', check: 'logOnRefs', title: 'Activity logged on linked records', logic: 'Save or status change is written to the change log of ' + [...new Set(refs.map(f => S.TABLES[f.a]?.title))].join(', ') })
  if (S.HERO_OF[key]) add({ id: `${K}-WB`, cls: 'cross-entity effects', kind: 'effect', check: 'workbench', title: 'Workbench updates linked records', logic: 'Actions on the workbench screen post stock, documents and status on related entities' })
  const inbound = S.ORDER.filter(k2 => S.TABLES[k2].fields.some(f => f.t === 'ref' && f.a === key))
  if (inbound.length) add({ id: `${K}-DEL`, cls: 'referential integrity', kind: 'guard', on: 'delete', check: 'notReferenced', title: 'Cannot delete while referenced', logic: 'Blocked while used by ' + inbound.map(k2 => S.TABLES[k2].title).slice(0, 6).join(', ') + (inbound.length > 6 ? '…' : '') })
  const mf = F.some(f => f.t === 'money')
  if (LEDGER.has(key) || (t.m === 'FI' && !isMaster(t)) || (mf && st && !isMaster(t))) add({ id: `${K}-POST`, cls: 'ledger / settlement', kind: 'effect', check: 'postAccounting', on: 'status', title: 'Posting creates accounting document', logic: 'Status Posted / Closed / Approved / Paid creates an accounting document' })
  const dts = F.filter(f => f.t === 'date' && /due|validTo|expiry|holdTill|refundable|reraValid|finish|endDate|forecast|warrantyTo|effective/i.test(f.name))
  dts.forEach(f => add({ id: `${K}-DUE-${f.name}`, cls: 'time-based jobs', kind: 'flag', check: 'overdue', field: f.name, title: `${f.l} passed`, logic: `Open record with ${f.l} before today is flagged (nightly job)` }))
  if (st && !isMaster(t)) add({ id: `${K}-AGEING`, cls: 'time-based jobs', kind: 'flag', check: 'openTooLong', field: st.name, value: 30, title: 'Open more than 30 days', logic: 'Open / pending records older than 30 days are flagged' })
  add({ id: `${K}-RBAC`, cls: 'access', kind: 'access', title: 'Role-based access', logic: 'Rights from the BPML role of each activity: ' + (Object.keys(S.RBAC[key] || {}).join(', ') || 'Superadmin only') })
  add({ id: `${K}-AUDIT`, cls: 'audit / versioning', kind: 'effect', check: 'auditTrail', title: 'Change log', logic: 'Created by / on and changed on kept; every change logged' })
  refs.forEach(f => add({ id: `${K}-REF-${f.name}`, cls: 'referential integrity', kind: 'guard', on: 'save', check: 'refExists', field: f.name, ref: f.a, title: `${f.l} must exist`, logic: `${f.l} must exist in ${S.TABLES[f.a]?.title}; referenced records cannot be deleted` }))
  if (idF.t === 'id' || isMaster(t)) add({ id: `${K}-UNIQ`, cls: 'idempotency / duplicates', kind: 'unique', fields: [idF.name], title: `Unique ${idF.l}`, logic: 'Duplicate keys are rejected' })
  if (F.some(f => f.name === 'vendorInvoiceNo')) add({ id: 'APINV-DUP', cls: 'idempotency / duplicates', kind: 'unique', fields: ['vendor', 'vendorInvoiceNo'], title: 'Duplicate vendor invoice', logic: 'Vendor + vendor invoice no. unique', origin: 'FI02A01-01' })
  const pd = F.find(f => f.t === 'date' && /posting|invoiceDate|valueDate/.test(f.name)); if (pd) add({ id: `${K}-PERIOD`, cls: 'time-based jobs', kind: 'guard', on: 'save', check: 'periodOpen', field: pd.name, title: 'Posting period open', logic: 'No posting into a closed period (R-FI-16)' })
  const cls = new Set(R.map(r => r.cls)); const trans = !isMaster(t) && !!st && spec[st.name].enum.length > 1 && !isReport(t)
  audit[key] = { n: cls.size, trans }
  // fields meta
  const fm = F.map(f => { const o = { name: f.name, label: f.l, kind: f.t === 'txt' ? 'text' : f.t }; if (f.t === 'ref') o.ref = f.a; if (f.aud) o.audit = true; if (spec[f.name]?.enum && (f.t === 'pick' || f.t === 'st' || f.t === 'bool')) o.options = spec[f.name].enum; if (f.t === 'id') o.prefix = f.a.split(':')[0]; return o })
  const fn = fileOf(key); const v = fn
  const src = `// Entity: ${t.title} — ${t.l2}. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ${TN} {
${F.map(f => `  ${f.name}: ${tsType(f)}`).join('\n')}${(EXTRA[key] || []).map(x => '\n  ' + x).join('')}
}

export const ${v}Meta: EntityMeta = ${q({ key, file: fn, type: TN, title: t.title, module: t.m, area: t.l2, idField: idF.name, master: isMaster(t), report: isReport(t), transactional: trans, origins, fields: fm })}

export const ${v}Spec: EntitySpec = ${q(spec)}

export const ${v}Rules: RuleSpec[] = ${q(R)}

export const ${v}Rows: ${TN}[] = [
${data.map(d => '  ' + q(d)).join(',\n')}
]
`
  fs.writeFileSync(OUT + fn + '.ts', src)
  reg.push({ key, fn, TN })
}
const idx = `// Entity registry — every entity file, in BPML order.
import type { EntityDef } from './types'
export type { EntityDef, EntityMeta, RuleSpec, FieldMeta, Row } from './types'
${reg.map(r => `import { ${r.fn}Meta, ${r.fn}Spec, ${r.fn}Rules, ${r.fn}Rows } from './${r.fn}'`).join('\n')}

export const ENTITIES: Record<string, EntityDef> = {
${reg.map(r => `  ${q(r.key)}: { meta: ${r.fn}Meta, spec: ${r.fn}Spec, rules: ${r.fn}Rules, rows: ${r.fn}Rows as unknown as EntityDef['rows'] },`).join('\n')}
}

export const ENTITY_ORDER: string[] = ${q(reg.map(r => r.key))}
`
fs.writeFileSync(OUT + 'index.ts', idx)
// BPML + governance data
const cc = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [camel(k), v]))
fs.writeFileSync(OUT + 'bpml.ts', `// Real Estate BPML — activities, end-to-end cycle, custom developments, BRD index and proposed KPIs (from the client workbook).
export interface BpmlActivity { m: string; l2: string; l3: string; l4: string; l5: string; what: string; uc: string; who: string; tc: string; fit: string; reuse: string }
export interface BpmlScenarioStep { s: string; n: number; what: string; m: string; act: string; who: string; out: string; story: string }
export interface RicefwGap { id: string; type: string; title: string; m: string; code: string; what: string; reuse: string; lvl: string; phase: string }
export interface BusinessKpi { id: string; m: string; k: string; f: string; ex: string; src: string; freq: string; own: string }
export interface BrdEntry { no: string; m: string; title: string; shared: string; codes: string }

export const bpmlActivities: BpmlActivity[] = ${q(S.BPML.acts)}

export const bpmlScenarios: BpmlScenarioStep[] = ${q(S.BPML.sc)}

export const ricefwGaps: RicefwGap[] = ${q(S.BPML.gaps)}

export const businessKpis: BusinessKpi[] = ${q(S.BPML.kpis)}

export const brdIndex: BrdEntry[] = ${q(S.BPML.brds)}
`)
fs.writeFileSync(OUT + 'traceability.ts', `// BPML L5 activity → screen map, workbench ↔ entity links, roles and RBAC derived from “Who does it”.
export interface RoleInfo { acts: number; mods: string[] }
export const l5ToScreen: Record<string, string> = ${q(S.L5MAP)}
export const workbenchOfEntity: Record<string, string> = ${q(S.HERO_OF)}
export const roles: Record<string, RoleInfo> = ${q(S.ROLES)}
export const rbac: Record<string, Record<string, string[]>> = ${q(S.RBAC)}
export const ruleAudit: Record<string, { n: number; trans: boolean }> = ${q(audit)}
`)
fs.writeFileSync(OUT + 'approval.ts', `// Entity: Approval requests — cross-module workflow inbox.
import type { EntitySpec } from '../lib/validation'
export interface Approval { id: string; m: string; type: string; doc: string; what: string; amt: number; role: string; age: number; rule: string; st: string; by?: string; note?: string; maker?: string; pay?: string[] }
export const approvalSpec: EntitySpec = { note: { label: 'Comment', max: 300 } }
export const approvalRows: Approval[] = ${q(S.APPROVALS.map(a => ({ id: a.id, m: a.m, type: a.type, doc: a.doc, what: a.what, amt: a.amt, role: a.role, age: a.age, rule: a.rule, st: a.st })))}
`)
fs.writeFileSync(OUT + 'demo.ts', `// Demo calendar, people, pricing constants and the edge cases planted in the sample data.
export interface DemoCalendar { today: string; fiscalYear: string }
export const demoCalendar: DemoCalendar = { today: ${q(S.TODAY)}, fiscalYear: '2026-27' }
export const demoPeople: string[] = ${q(S.PEOPLE)}
/** Records that carry a deliberate edge case (used by the walker and the demo guide). */
export const demoEdge: Record<string, string> = ${q(S.EDGE)}
export const preSalesTeam: string[] = ${q(S.PEOPLE.slice(0, 6))}
export const salesManagers: string[] = ${q(S.PEOPLE.slice(6, 9))}
export const months: string[] = ['Jul-26', 'Aug-26', 'Sep-26', 'Oct-26', 'Nov-26', 'Dec-26']
`)
console.log('entities', reg.length, 'pending', Object.entries(audit).filter(([, a]) => a.trans && a.n / 12 < .8).map(([k]) => k))
// ---- codes.ts: every status / option value and role as a named constant (screens never type literals) ----
const key = v => { let k = String(v).replace(/₹/g, 'Rs').replace(/%/g, 'Pct').replace(/\+/g, 'Plus').replace(/&/g, 'And').replace(/[^A-Za-z0-9 ]+/g, ' ').trim().split(/\s+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(''); if (/^\d/.test(k)) k = 'N' + k; return k || 'Dash' }
const stv = new Map()
for (const k of S.ORDER) for (const f of S.TABLES[k].fields) if (['st', 'pick'].includes(f.t) && f.a) for (const v of f.a.split(',')) if (v && !stv.has(key(v))) stv.set(key(v), v)
for (const v of ['Yes', 'No', '—', 'Pending', 'Success', 'Outbound', 'Inbound', 'OK', 'Not OK', 'NA']) if (!stv.has(key(v))) stv.set(key(v), v)
const roleNames = [...new Set(['Superadmin', 'System', 'CFO', 'MD', 'Sales Head', 'Leasing Head', 'Project Manager', 'Legal Head', ...Object.keys(S.ROLES)])]
const projects = S.DB.plant.map(p => p.project_code)
fs.writeFileSync(OUT + 'codes.ts', `// Named constants for every status / option value, role and project code in the data. Generated — do not hand-edit.
export const ST = ${q(Object.fromEntries([...stv.entries()].sort()))} as const
export type StatusCode = (typeof ST)[keyof typeof ST]
export const ROLE = ${q(Object.fromEntries(roleNames.map(r => [key(r), r])))} as const
export const PROJECT = ${q(Object.fromEntries(projects.map(p => ['P' + p, p])))} as const
export const DEMO = { AllPlants: 'ALL', BadGstin: '09ABCDE1234X1Z' } as const
`)
console.log('codes', stv.size, 'roles', roleNames.length)
