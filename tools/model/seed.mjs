// Consistent hero data: units, bookings, demands, receipts, leads, leases, facility, projects, P2P, land.
// Every number is derived (sale value from price master, demands from payment plan and construction stage, …)
import { DB, TABLES, mk, rnd, ri, pick, dago, dfwd, days, r0, PEOPLE, TODAY_ISO, iso, addD } from './core.mjs'

export const PARAMS = {
  crestRate: 14500, villaRate: 9800, floorRise: 50, floorRiseFrom: 4, parkingSlot: 600000, club: 350000, powerBackup: 150000,
  plc: { Park: 300, Pool: 300, 'Golf view': 400, Corner: 200, Road: 0 }, gstResidential: 5, gstVillaEffective: 3.6,
  rera10: 10, escrowPct: 70, tdsRate: 1, tdsThreshold: 5000000, interestPa: 12, gstOnInterest: 18, forfeitPct: 10,
}
const FIRST = ['Aarav', 'Vivaan', 'Aditya', 'Ishaan', 'Kabir', 'Arjun', 'Reyansh', 'Ananya', 'Diya', 'Saanvi', 'Myra', 'Kiara', 'Rohan', 'Nikhil', 'Siddharth', 'Meera', 'Tara', 'Ira', 'Rahul', 'Kunal', 'Varun', 'Pooja', 'Neha', 'Shreya', 'Manish', 'Amit', 'Gaurav', 'Ritika', 'Sanya', 'Devansh']
const LAST = ['Malhotra', 'Kapoor', 'Agarwal', 'Rastogi', 'Tandon', 'Mehrotra', 'Srivastava', 'Khanna', 'Bajaj', 'Jaiswal', 'Singhania', 'Oberoi', 'Saxena', 'Bhatia', 'Chopra', 'Seth', 'Goenka', 'Mittal', 'Arora', 'Sahni']
const person = () => `${pick(FIRST)} ${pick(LAST)}`
const pan = p => 'ABC' + p + 'K' + String(ri(1000, 9999)) + 'Q'
const mob = () => '+91 9' + ri(100000000, 999999999)
const vehicle = () => 'UP32' + pick(['AT', 'BN', 'HM', 'KR']) + ri(1000, 9999)

// ---------- projects, towers, units, prices, plans ----------
function units() {
  DB.tower = [
    mk('tower', { tower: 'CR-A', project: '1101', floors: 24, units_per_floor: 4, configuration: '3 BHK + Study', construction_stage: '15th slab', last_slab_cast_on: dago(9), status: 'Active' }),
    mk('tower', { tower: 'CR-B', project: '1101', floors: 24, units_per_floor: 4, configuration: '4 BHK', construction_stage: '10th slab', last_slab_cast_on: dago(6), status: 'Active' }),
    mk('tower', { tower: 'CR-C', project: '1101', floors: 24, units_per_floor: 4, configuration: '4 BHK', construction_stage: '5th slab', last_slab_cast_on: dago(12), status: 'Active' }),
    mk('tower', { tower: 'AV-P1', project: '1102', floors: 1, units_per_floor: 24, configuration: 'Villa plot', construction_stage: 'OC received', last_slab_cast_on: dago(120), status: 'Active' }),
    mk('tower', { tower: 'AV-P2', project: '1102', floors: 1, units_per_floor: 16, configuration: 'Villa plot', construction_stage: 'Foundation', last_slab_cast_on: dago(30), status: 'Active' }),
  ]
  DB.unit = []
  const face = i => ['Park', 'Pool', 'Golf view', 'Corner'][i % 4]
  for (const t of ['CR-A', 'CR-B', 'CR-C']) for (let f = 1; f <= 24; f++) for (let u = 1; u <= 4; u++) {
    const pent = t === 'CR-C' && f >= 23
    const type = t === 'CR-A' ? '3 BHK + Study' : pent ? 'Penthouse' : '4 BHK'
    const sup = type === '3 BHK + Study' ? 3150 : pent ? 6400 : 4250
    DB.unit.push(mk('unit', { unit: `${t}-${f}${String(u).padStart(2, '0')}`, project: '1101', tower: t, floor: f, type, carpet_area_sq_ft: Math.round(sup * 0.68), super_area_sq_ft: sup, facing: face(u - 1), base_rate_sq_ft: PARAMS.crestRate, plc_sq_ft: PARAMS.plc[face(u - 1)], covered_parking: pent ? 3 : 2, affordable_housing: 'No', hold_till: '', status: 'Available' }))
  }
  for (const [ph, n] of [['AV-P1', 24], ['AV-P2', 16]]) for (let i = 1; i <= n; i++) {
    const big = i % 3 === 0; const sup = big ? 4500 : 2700
    DB.unit.push(mk('unit', { unit: `${ph}-${String(i).padStart(3, '0')}`, project: '1102', tower: ph, floor: 0, type: big ? 'Villa plot 500 sq.yd' : 'Villa plot 300 sq.yd', carpet_area_sq_ft: sup, super_area_sq_ft: sup, facing: i % 5 === 0 ? 'Corner' : 'Park', base_rate_sq_ft: PARAMS.villaRate, plc_sq_ft: i % 5 === 0 ? 200 : 300, covered_parking: 0, affordable_housing: 'No', hold_till: '', status: 'Available' }))
  }
  DB.parking = []
  for (let i = 1; i <= 60; i++) DB.parking.push(mk('parking', { slot: `CR-B1-${String(i).padStart(3, '0')}`, project: '1101', level: i <= 30 ? 'B1' : 'B2', type: i % 6 === 0 ? 'EV-ready covered' : 'Covered', allotted_to_unit: '', price: PARAMS.parkingSlot, status: 'Available' }))
  DB.price = [
    ['BSP-CR', '1101', 'Basic sale price', 'Per sq.ft. super area', PARAMS.crestRate, 'Yes'], ['PLC-PARK', '1101', 'PLC — park / pool facing', 'Per sq.ft. super area', 300, 'Yes'], ['PLC-GOLF', '1101', 'PLC — golf view', 'Per sq.ft. super area', 400, 'Yes'], ['PLC-CRNR', '1101', 'PLC — corner', 'Per sq.ft. super area', 200, 'Yes'],
    ['FLR-RISE', '1101', 'Floor rise above 4th floor', 'Per sq.ft. per floor', PARAMS.floorRise, 'Yes'], ['PARK-CVD', '1101', 'Covered car parking', 'Per slot', PARAMS.parkingSlot, 'Yes'], ['CLUB', '1101', 'Club membership', 'Lump sum', PARAMS.club, 'Yes'], ['PWR-BKP', '1101', 'Power back-up (10 kVA)', 'Lump sum', PARAMS.powerBackup, 'Yes'],
    ['IFMS', '1101', 'Interest-free maintenance security (at possession)', 'Per sq.ft. super area', 150, 'No'],
    ['BSP-AV', '1102', 'Basic sale price — villa plots', 'Per sq.ft. super area', PARAMS.villaRate, 'Yes'], ['DEV-AV', '1102', 'Development charges share 20% (GST 18%), land share exempt', 'Lump sum', 0, 'Yes'],
  ].map(([c, p, d, b, r, g]) => mk('price', { condition: c, project: p, description: d, basis: b, rate: r, gst_applicable: g, valid_from: '2026-04-01', valid_to: '2027-03-31', status: 'Active' }))
  DB.payplan = [
    mk('payplan', { plan: 'CLP-CR', project: '1101', type: 'Construction linked', milestones: 10, booking: 10, discount_for_plan: 0, status: 'Active' }),
    mk('payplan', { plan: 'DPP-CR', project: '1101', type: 'Down payment', milestones: 3, booking: 10, discount_for_plan: 4, status: 'Active' }),
    mk('payplan', { plan: 'TLP-AV', project: '1102', type: 'Time linked', milestones: 6, booking: 10, discount_for_plan: 0, status: 'Active' }),
  ]
  const CLP = [['On booking', 10, 0, 'On booking'], ['Within 30 days of booking (agreement)', 10, 0, 'Within 30 days of booking'], ['On completion of foundation', 10, 10, 'On stage completion'], ['On casting of 5th slab', 10, 25, 'On stage completion'], ['On casting of 10th slab', 10, 40, 'On stage completion'], ['On casting of 15th slab', 10, 55, 'On stage completion'], ['On casting of 20th slab', 10, 70, 'On stage completion'], ['On casting of top slab', 10, 80, 'On stage completion'], ['On brickwork and plaster', 10, 90, 'On stage completion'], ['On offer of possession', 10, 100, 'On offer of possession']]
  const DPP = [['On booking', 10, 0, 'On booking'], ['Within 45 days of booking', 85, 0, 'Within 30 days of booking'], ['On offer of possession', 5, 100, 'On offer of possession']]
  const TLP = [['On booking', 10, 0, 'On booking'], ['Within 30 days of booking (agreement)', 15, 0, 'Within 30 days of booking'], ['On completion of roads and sewer', 25, 40, 'On stage completion'], ['On completion of boundary and power', 20, 60, 'On stage completion'], ['On completion certificate', 20, 90, 'On stage completion'], ['On offer of possession', 10, 100, 'On offer of possession']]
  DB.planline = []
  for (const [p, L] of [['CLP-CR', CLP], ['DPP-CR', DPP], ['TLP-AV', TLP]]) L.forEach(([m, pc, poc, rule], i) => DB.planline.push(mk('planline', { plan: p, seq: i + 1, milestone: m, due: pc, poc, due_rule: rule, status: 'Active' })))
  DB.scheme = [
    mk('scheme', { scheme: 'FESTIVE-26', project: '1101', type: 'Price discount', description: '₹250 / sq.ft. off on BSP till 31 Dec', value: 250, valid_to: '2026-12-31', max_units: 30, used: 0, status: 'Active' }),
    mk('scheme', { scheme: 'MODULAR-KIT', project: '1101', type: 'Gift', description: 'Modular kitchen by Häfele-grade vendor', value: 450000, valid_to: '2027-03-31', max_units: 25, used: 0, status: 'Active' }),
    mk('scheme', { scheme: 'CLUB-WAIVE', project: '1101', type: 'Waiver', description: 'Club membership waived', value: PARAMS.club, valid_to: '2026-10-31', max_units: 20, used: 0, status: 'Expired' }),
    mk('scheme', { scheme: 'VILLA-EARLY', project: '1102', type: 'Price discount', description: '₹300 / sq.ft. early bird', value: 300, valid_to: '2026-06-30', max_units: 15, used: 0, status: 'Expired' }),
  ]
}

// ---------- customers, bookings, demands, receipts ----------
const STAGE_BILLED = { 'CR-A': 6, 'CR-B': 5, 'CR-C': 4, 'AV-P1': 6, 'AV-P2': 3 }
const STAGE_DATE = { 'CR-A': [0, 0, 420, 300, 190, 70], 'CR-B': [0, 0, 330, 180, 60], 'CR-C': [0, 0, 160, 25], 'AV-P1': [0, 0, 380, 260, 150, 40], 'AV-P2': [0, 0, 30] }
export const EDGE = {}
function sales() {
  DB.broker = [['Square Yards Lucknow', 'UPRERAAGT1201'], ['Anarock Advisory', 'UPRERAAGT1188'], ['PropTiger Partner', 'UPRERAAGT1355'], ['Awadh Realty', 'UPRERAAGT0901'], ['Nawab Estates', 'UPRERAAGT1450'], ['Prime Homes Gomti', 'UPRERAAGT1612']]
    .map(([n, r], i) => mk('broker', { broker: 'CP' + (7001 + i), name: n, rera_agent_no: r, pan: pan('F'), commission: [2, 2.5, 2, 1.5, 2, 1.5][i], bookings_ytd: 0, status: i === 5 ? 'Blocked' : 'Active' }))
  DB.cust = []; DB.booking = []; DB.demand = []; DB.rcpt = []; DB.interest = []; DB.dunning = []; DB.loan = []; DB.agreement = []; DB.brokerage = []; DB.tds26 = []
  const plans = Object.fromEntries(['CLP-CR', 'DPP-CR', 'TLP-AV'].map(p => [p, DB.planline.filter(l => l.plan === p)]))
  let cn = 100000, so = 4100000, inv = 9100000, rc = 8800000, it = 600, dn = 3000, hl = 400, ag = 3100, bk = 100, tr = 500
  const sold = { 'CR-A': 52, 'CR-B': 36, 'CR-C': 18, 'AV-P1': 16, 'AV-P2': 6 }
  let k = 0
  for (const [tw, n] of Object.entries(sold)) {
    const pool = DB.unit.filter(u => u.tower === tw).map(u => [rnd(), u]).sort((x, y) => x[0] - y[0]).map(x => x[1])
    const chosen = pool.slice(0, n).sort((x, y) => (x.unit < y.unit ? -1 : 1))
    for (const u of chosen) {
      k++
      const name = person(); const nri = rnd() < .12
      const c = mk('cust', { customer: 'C' + (++cn), name, co_applicant: rnd() < .55 ? person().split(' ')[0] + ' ' + name.split(' ')[1] : '', pan: pan('P'), aadhaar_masked: 'XXXX XXXX ' + ri(1000, 9999), mobile: mob(), e_mail: name.split(' ')[0].toLowerCase() + '.' + name.split(' ')[1].toLowerCase() + '@example.in', residency: nri ? 'NRI' : 'Resident', gstin_b2b: k % 23 === 0 ? '09AAFCS' + ri(1000, 9999) + 'R1Z' + ri(1, 9) : '', home_loan_bank: rnd() < .42 ? pick(['HDFC Bank', 'SBI', 'ICICI Bank', 'Axis Bank']) : '—', status: 'Active' })
      DB.cust.push(c)
      const villa = u.project === '1102'
      const plan = villa ? 'TLP-AV' : k % 9 === 0 ? 'DPP-CR' : 'CLP-CR'
      const lines = plans[plan]
      const maxAge = villa ? 560 : tw === 'CR-A' ? 540 : tw === 'CR-B' ? 400 : 220
      const bdate = dago(ri(40, maxAge))
      const brk = rnd() < .45 ? DB.broker[ri(0, 4)] : null
      const scheme = !villa && rnd() < .25 ? DB.scheme[ri(0, 1)] : null
      const sup = u.super_area_sq_ft
      const basic = sup * u.base_rate_sq_ft
      const plc = sup * u.plc_sq_ft + (villa ? 0 : sup * PARAMS.floorRise * Math.max(0, u.floor - PARAMS.floorRiseFrom))
      const parking = u.covered_parking * PARAMS.parkingSlot
      const other = villa ? 0 : PARAMS.club + PARAMS.powerBackup
      let disc = scheme && scheme.type === 'Price discount' ? sup * scheme.value : 0
      disc += Math.round(basic * (pick([0, 0, 0, 0.5, 1, 1.5]) / 100))
      if (plan === 'DPP-CR') disc += Math.round(basic * 0.04)
      const agv = basic + plc + parking + other - disc
      const gstPct = villa ? PARAMS.gstVillaEffective : PARAMS.gstResidential
      const gst = Math.round(agv * gstPct / 100)
      const b = mk('booking', { sales_order: 'SO' + (++so), customer: c.customer, unit: u.unit, project: u.project, booking_date: bdate, payment_plan: plan, broker: brk ? brk.broker : '', scheme: scheme ? scheme.scheme : '', basic_sale_value: basic, plc, parking, other_charges: other, discount: disc, agreement_value: agv, gst_rate: gstPct, gst, total_consideration: agv + gst, billed: 0, received: 0, overdue: 0, interest_due: 0, agreement_status: 'Executed', loan_status: c.home_loan_bank !== '—' ? 'Disbursing' : '—', dunning_level: '—', status: 'Agreement done' })
      if (brk) brk.bookings_ytd++
      if (scheme) scheme.used++
      u.status = 'Booked'
      // milestones billed: booking + agreement + stages reached (time-based for TLP)
      const age = days(bdate, TODAY_ISO)
      const nBill = plan === 'DPP-CR' ? 2 : STAGE_BILLED[tw]
      const dateOf = l => { const stageAgo = STAGE_DATE[tw][l.seq - 1]; return l.seq === 1 ? bdate : l.seq === 2 ? iso(addD(new Date(bdate), 30)) : (stageAgo && days(bdate, dago(stageAgo)) > 0 ? dago(stageAgo) : iso(addD(new Date(bdate), 31))) }
      const toBill = lines.slice(0, nBill).filter(l => dateOf(l) <= TODAY_ISO)
      const lastSeq = toBill.length ? toBill[toBill.length - 1].seq : 0
      const behaviour = k % 10 === 7 ? 'late' : plan === 'DPP-CR' ? 'good' : k % 10 === 4 ? 'overdue' : k % 17 === 5 ? 'severe' : 'good'
      let billed = 0, recd = 0, overdue = 0, intDue = 0
      for (const l of toBill) {
        const d = dateOf(l)
        const taxable = Math.round(agv * l.due / 100); const g = Math.round(taxable * gstPct / 100)
        const due = iso(addD(new Date(d), 15))
        const late = days(due, TODAY_ISO)
        const last = l.seq === lastSeq
        let paid = taxable + g, status = 'Paid'
        if (behaviour === 'overdue' && last && late > 0) { paid = 0; status = 'Overdue' }
        if (behaviour === 'severe' && l.seq >= 3 && l.seq >= lastSeq - 2 && late > 0) { paid = 0; status = 'Overdue' }
        if (behaviour === 'good' && last && late <= 0) { paid = 0; status = 'Open' }
        if (k % 13 === 0 && last && late > 0) { paid = Math.round((taxable + g) * 0.6); status = 'Partly paid' }
        if (l.seq === 1) { paid = taxable + g; status = 'Paid' }
        const di = mk('demand', { invoice: 'INV' + (++inv), sales_order: b.sales_order, customer: c.customer, milestone: l.milestone, seq: l.seq, invoice_date: d, due_date: due, taxable, gst: g, total: taxable + g, received: paid, balance: taxable + g - paid, irn: c.gstin_b2b ? 'IRN' + ri(100000, 999999) : '', sent_via: 'E-mail + WhatsApp', status })
        DB.demand.push(di)
        billed += taxable + g
        if (paid > 0) {
          const payDelay = behaviour === 'late' && l.seq > 1 && l.seq === lastSeq - 1 ? ri(25, 70) : ri(-10, 8)
          const pdate = iso(addD(new Date(due), payDelay)) > TODAY_ISO ? TODAY_ISO : iso(addD(new Date(due), payDelay))
          const nonGst = Math.round(paid / (1 + gstPct / 100)); const tds = agv >= PARAMS.tdsThreshold ? Math.round(nonGst * PARAMS.tdsRate / 100) : 0
          const loanPay = c.home_loan_bank !== '—' && l.seq >= 3
          DB.rcpt.push(mk('rcpt', { receipt: 'RCT' + (++rc), customer: c.customer, sales_order: b.sales_order, receipt_date: pdate, mode: loanPay ? 'Home loan disbursement' : pick(['VAN (virtual account)', 'VAN (virtual account)', 'RTGS', 'Cheque']), amount: paid - tds, tds_194ia: tds, escrow_rera_70: Math.round((paid - tds) * PARAMS.escrowPct / 100), bank: 'ICICI Bank', utr_cheque_no: 'ICIC' + ri(10000000, 99999999), status: 'Posted' }))
          recd += paid
          const lateDays = days(due, pdate)
          if (lateDays > 0) { const ii = Math.round(taxable * PARAMS.interestPa / 100 * lateDays / 365); DB.interest.push(mk('interest', { interest_doc: 'INT' + (++it), sales_order: b.sales_order, invoice: di.invoice, days_late: lateDays, rate_p_a: PARAMS.interestPa, interest: ii, gst_on_interest: Math.round(ii * .18), waiver_requested: 0, waiver_approver: '—', status: k % 3 ? 'Paid' : 'Billed' })); if (k % 3 === 0) intDue += ii + Math.round(ii * .18) }
        }
        if (status === 'Overdue' || status === 'Partly paid') {
          overdue += taxable + g - paid
          if (late > 0) { const ii = Math.round((taxable + g - paid) / (1 + gstPct / 100) * PARAMS.interestPa / 100 * late / 365); DB.interest.push(mk('interest', { interest_doc: 'INT' + (++it), sales_order: b.sales_order, invoice: di.invoice, days_late: late, rate_p_a: PARAMS.interestPa, interest: ii, gst_on_interest: Math.round(ii * .18), waiver_requested: 0, waiver_approver: '—', status: 'Calculated' })); intDue += ii + Math.round(ii * .18) }
        }
      }
      b.billed = billed; b.received = recd; b.overdue = overdue; b.interest_due = intDue
      const maxLate = Math.max(0, ...DB.demand.filter(d => d.sales_order === b.sales_order && d.status !== 'Paid' && d.status !== 'Open').map(d => days(d.due_date, TODAY_ISO)))
      b.dunning_level = maxLate >= 90 ? 'L4' : maxLate >= 60 ? 'L3' : maxLate >= 30 ? 'L2' : maxLate >= 7 ? 'L1' : '—'
      if (b.dunning_level !== '—') DB.dunning.push(mk('dunning', { dunning: 'DUN' + (++dn), sales_order: b.sales_order, level: b.dunning_level, overdue, interest_shown: intDue, sent_via: b.dunning_level === 'L4' ? 'Courier + E-mail' : 'E-mail + WhatsApp', sent_on: dago(ri(1, 12)), approval_l4: b.dunning_level === 'L4' ? 'Pending' : '—', status: b.dunning_level === 'L4' ? 'Pending approval' : 'Sent' }))
      const oldAgr = days(bdate, TODAY_ISO) > 120
      DB.agreement.push(mk('agreement', { agreement: 'AGR' + (++ag), sales_order: b.sales_order, type: villa ? 'Sub-lease deed' : 'Agreement for sale', collected_before_agreement: 10, executed_on: iso(addD(new Date(bdate), ri(12, 29))), registered_on: oldAgr ? iso(addD(new Date(bdate), ri(35, 70))) : '', stamp_duty: Math.round(agv * .07), status: oldAgr ? 'Registered' : 'Executed' }))
      b.agreement_status = oldAgr ? 'Registered' : 'Executed'; b.status = oldAgr ? 'Registered' : 'Agreement done'
      u.status = oldAgr ? 'Registered' : 'Sold'
      if (c.home_loan_bank !== '—') { const sanc = Math.round(agv * pick([.6, .7, .75, .8])); DB.loan.push(mk('loan', { loan: 'HL' + (++hl), sales_order: b.sales_order, bank: c.home_loan_bank, sanctioned: sanc, disbursed: Math.min(sanc, Math.round(recd * .55)), ptm_signed: 'Yes', noc_issued: 'Yes', status: 'Disbursing' })) }
      if (brk) { const amt = Math.round(agv * brk.commission / 100); const pct = recd / (agv + gst) * 100; DB.brokerage.push(mk('brokerage', { brokerage: 'BRK' + (++bk), broker: brk.broker, sales_order: b.sales_order, basis: agv, rate: brk.commission, amount: amt, payable_after_received: 20, status: pct >= 20 ? (rnd() < .7 ? 'Paid' : 'Payable') : 'Accrued' })) }
      const tdsBooks = DB.rcpt.filter(r => r.sales_order === b.sales_order).reduce((a, r) => a + r.tds_194ia, 0)
      if (tdsBooks) { const m = k % 8 === 3 ? 'Short in 26AS' : k % 11 === 6 ? 'Not in 26AS' : 'Matched'; const as = m === 'Matched' ? tdsBooks : m === 'Not in 26AS' ? 0 : Math.round(tdsBooks * .7); DB.tds26.push(mk('tds26', { line: 'TR' + (++tr), customer: c.customer, sales_order: b.sales_order, books_tds: tdsBooks, n26as_16b_tds: as, difference: tdsBooks - as, form_16b_received: m === 'Matched' ? 'Yes' : 'No', status: m })) }
      DB.booking.push(b)
    }
  }
  // ---- edge cases on purpose ----
  const crA = DB.booking.filter(b => b.unit.startsWith('CR-A'))
  // 1) fresh booking, agreement not executed, 10% collected → RERA 10% guard blocks 2nd demand
  const fresh = DB.unit.find(u => u.tower === 'CR-B' && u.status === 'Available' && u.floor === 18)
  {
    const name = 'Ishaan Singhania'; const c = mk('cust', { customer: 'C' + (++cn), name, co_applicant: 'Myra Singhania', pan: 'ABCPS4471Q', aadhaar_masked: 'XXXX XXXX 4471', mobile: '+91 9839012345', e_mail: 'ishaan.singhania@example.in', residency: 'Resident', gstin_b2b: '', home_loan_bank: 'HDFC Bank', status: 'Active' }); DB.cust.push(c)
    const sup = fresh.super_area_sq_ft; const basic = sup * PARAMS.crestRate; const plc = sup * fresh.plc_sq_ft + sup * PARAMS.floorRise * (fresh.floor - PARAMS.floorRiseFrom); const park = 2 * PARAMS.parkingSlot; const other = PARAMS.club + PARAMS.powerBackup; const agv = basic + plc + park + other; const gst = Math.round(agv * .05)
    const b = mk('booking', { sales_order: 'SO' + (++so), customer: c.customer, unit: fresh.unit, project: '1101', booking_date: dago(9), payment_plan: 'CLP-CR', broker: '', scheme: '', basic_sale_value: basic, plc, parking: park, other_charges: other, discount: 0, agreement_value: agv, gst_rate: 5, gst, total_consideration: agv + gst, billed: 0, received: 0, overdue: 0, interest_due: 0, agreement_status: 'Not executed', loan_status: 'Sanctioned', dunning_level: '—', status: 'Booked' })
    const tx = Math.round(agv * .1); const g = Math.round(tx * .05)
    DB.demand.push(mk('demand', { invoice: 'INV' + (++inv), sales_order: b.sales_order, customer: c.customer, milestone: 'On booking', seq: 1, invoice_date: dago(9), due_date: dfwd(6), taxable: tx, gst: g, total: tx + g, received: tx + g, balance: 0, irn: '', sent_via: 'E-mail + WhatsApp', status: 'Paid' }))
    const nonG = tx; const tds = Math.round(nonG / 100)
    DB.rcpt.push(mk('rcpt', { receipt: 'RCT' + (++rc), customer: c.customer, sales_order: b.sales_order, receipt_date: dago(8), mode: 'RTGS', amount: tx + g - tds, tds_194ia: tds, escrow_rera_70: Math.round((tx + g - tds) * .7), bank: 'ICICI Bank', utr_cheque_no: 'ICIC77120034', status: 'Posted' }))
    b.billed = tx + g; b.received = tx + g; fresh.status = 'Booked'; DB.booking.push(b)
    DB.agreement.push(mk('agreement', { agreement: 'AGR' + (++ag), sales_order: b.sales_order, type: 'Agreement for sale', collected_before_agreement: 10, executed_on: '', registered_on: '', stamp_duty: Math.round(agv * .07), status: 'Draft' }))
    EDGE.reraBooking = b.sales_order
  }
  // 2) severe defaulter → cancellation requested (L4 approved)
  const sev = DB.booking.filter(b => b.dunning_level === 'L4')[0] || crA[5]
  sev.status = 'Cancellation requested'; EDGE.cancelBooking = sev.sales_order
  DB.cancel = []
  { const fr = Math.round(sev.agreement_value * PARAMS.forfeitPct / 100); const br = DB.brokerage.find(x => x.sales_order === sev.sales_order); const brokerage = br && br.status === 'Paid' ? br.amount : 0; const intr = sev.interest_due; const gstRev = DB.demand.filter(d => d.sales_order === sev.sales_order).reduce((a, d) => a + Math.round(d.received / (1 + sev.gst_rate / 100) * sev.gst_rate / 100), 0)
    DB.cancel.push(mk('cancel', { cancellation: 'CXL501', sales_order: sev.sales_order, reason: 'Non-payment', received_till_date: sev.received, forfeiture: fr, brokerage_recovery: brokerage, interest_recovery: intr, gst_reversal_credit_note: gstRev, refund: Math.max(0, sev.received - fr - brokerage - intr), approver: 'Sales Head', status: 'Requested' })) }
  // 3) an older cancellation, already refunded — unit back in inventory
  { const u = DB.unit.find(x => x.tower === 'CR-A' && x.status === 'Available' && x.floor === 11); DB.cancel.push(mk('cancel', { cancellation: 'CXL500', sales_order: 'SO4099871', reason: 'Loan rejected', received_till_date: 3912000, forfeiture: 1520000, brokerage_recovery: 0, interest_recovery: 0, gst_reversal_credit_note: 0, refund: 2392000, approver: 'Sales Head', status: 'Refunded' })); EDGE.releasedUnit = u.unit }
  // 4) holds: one live, one expired hold
  const avA = DB.unit.filter(u => u.tower === 'CR-A' && u.status === 'Available')
  avA[0].status = 'Hold'; avA[0].hold_till = dfwd(1); EDGE.holdLive = avA[0].unit
  avA[1].status = 'Hold'; avA[1].hold_till = dago(2); EDGE.holdExpired = avA[1].unit
  DB.unit.filter(u => u.tower === 'CR-C' && u.floor === 24).forEach(u => { if (u.status === 'Available') u.status = 'Blocked' })
  // 5) change requests
  const pick3 = DB.booking.filter(b => b.status === 'Registered').slice(3, 9)
  DB.chg = [
    mk('chg', { request: 'CR901', sales_order: pick3[0].sales_order, type: 'Area change', old_value: '3150 sq.ft.', new_value: '3228 sq.ft. (+2.5%)', value_impact: 78 * PARAMS.crestRate, charges: 0, status: 'Requested' }),
    mk('chg', { request: 'CR902', sales_order: pick3[1].sales_order, type: 'Name addition', old_value: '—', new_value: 'Spouse as co-applicant', value_impact: 0, charges: 25000, status: 'Done' }),
    mk('chg', { request: 'CR903', sales_order: pick3[2].sales_order, type: 'Transfer of ownership', old_value: DB.booking.find(b => b === pick3[2]).customer, new_value: 'New buyer (resale)', value_impact: 0, charges: 25000, status: 'Requested' }),
    mk('chg', { request: 'CR904', sales_order: pick3[3].sales_order, type: 'Unit shifting', old_value: pick3[3].unit, new_value: 'Higher floor, same tower', value_impact: 6 * 3150 * PARAMS.floorRise, charges: 0, status: 'Approved' }),
    mk('chg', { request: 'CR905', sales_order: pick3[4].sales_order, type: 'Area change', old_value: '4250 sq.ft.', new_value: '4420 sq.ft. (+4.0%)', value_impact: 170 * PARAMS.crestRate, charges: 0, status: 'Requested' }),
  ]
  EDGE.areaBooking = pick3[0].sales_order
  // 6) unidentified receipt in suspense
  DB.rcpt.push(mk('rcpt', { receipt: 'RCT' + (++rc), customer: '', sales_order: '', receipt_date: dago(1), mode: 'RTGS', amount: 1875000, tds_194ia: 0, escrow_rera_70: 0, bank: 'ICICI Bank', utr_cheque_no: 'HDFC0034418871', status: 'Unidentified' }))
  // villas phase 1: OC received → possession
  DB.oc = [mk('oc', { oc: 'OC11', project: '1102', tower: 'AV-P1', applied_on: dago(110), received_on: dago(45), authority: 'LDA', possession_milestone_billed: 'Yes', status: 'Received' }), mk('oc', { oc: 'OC12', project: '1101', tower: 'CR-A', applied_on: '', received_on: '', authority: 'LDA', possession_milestone_billed: 'No', status: 'Applied' })]
  DB.oc[1].status = 'Applied'; DB.oc[1].applied_on = dfwd(400)
  DB.oc = DB.oc.slice(0, 1)
  DB.possession = []; DB.inspect = []
  let ps = 2000, pi = 800
  for (const b of DB.booking.filter(x => x.unit.startsWith('AV-P1'))) {
    const dues = b.overdue + b.interest_due === 0 && !DB.demand.some(d => d.sales_order === b.sales_order && d.balance > 0)
    const snag = ri(0, 9); const closed = dues ? snag : ri(0, snag)
    DB.inspect.push(mk('inspect', { inspection: 'PPI' + (++pi), unit: b.unit, customer: b.customer, inspection_date: dago(ri(3, 30)), items_checked: 120, snags_found: snag, snags_closed: closed, clearance: snag === closed ? 'Cleared' : 'Pending', status: snag === closed ? 'Cleared' : 'Snags open' }))
    const offer = dago(ri(12, 50)); const ho = dues && snag === closed && b.status === 'Registered' && pi % 4 !== 0
    DB.possession.push(mk('possession', { possession: 'POS' + (++ps), unit: b.unit, customer: b.customer, offer_letter_date: offer, dues_cleared: dues ? 'Yes' : 'No', inspection: snag === closed ? 'Cleared' : 'Snags open', registry: b.status === 'Registered' ? 'Done' : 'Pending', handover_date: ho ? dago(ri(2, 30)) : '', status: ho ? 'Handed over' : days(offer, TODAY_ISO) > 30 ? 'Overdue' : dues && snag === closed ? 'Ready' : 'Offered' }))
    if (ho) { b.status = 'Possession'; DB.unit.find(u => u.unit === b.unit).status = 'Possession' }
  }
  DB.cnote = [mk('cnote', { note: 'CN7701', type: 'Credit note', sales_order: 'SO4099871', reason: 'Cancellation', taxable: 0, gst: 0, status: 'Posted' })]
}

// ---------- CRM ----------
function crm() {
  DB.lead = []; DB.visit = []; DB.opp = []
  const src = ['99acres', 'MagicBricks', 'Facebook lead form', 'Google Ads', 'Walk-in', 'Channel partner', 'Referral (resident)', 'Luxury expo Dubai']
  const stages = ['New', 'Contacted', 'Prospect', 'Site visit planned', 'Site visit done', 'Negotiation', 'Booked', 'Future prospect', 'Not interested', 'Dormant pool']
  let ld = 240000, sv = 5000, op = 70000
  for (let i = 0; i < 140; i++) {
    const st = i < 12 ? 'New' : pick(stages)
    const s = src[i % 7 === 0 ? 7 : ri(0, 6)]
    const name = person()
    const cfg = pick(['3 BHK + Study', '4 BHK', '4 BHK', 'Penthouse', 'Villa plot 300 sq.yd', 'Villa plot 500 sq.yd'])
    const budget = cfg === 'Penthouse' ? ri(90, 140) * 100000 : cfg === '4 BHK' ? ri(62, 90) * 100000 : cfg === '3 BHK + Study' ? ri(42, 62) * 100000 : ri(26, 52) * 100000
    const prof = ['Prospect', 'Site visit planned', 'Site visit done', 'Negotiation', 'Booked'].includes(st)
    const last = st === 'Dormant pool' ? ri(61, 120) : st === 'Not interested' ? ri(10, 75) : st === 'Future prospect' ? ri(15, 45) : ri(0, 20)
    const l = mk('lead', { lead_id: 'LD' + (++ld), name, mobile: mob(), e_mail: name.split(' ')[0].toLowerCase() + '@example.in', source: s, project_interest: cfg.startsWith('Villa') ? '1102' : '1101', configuration: prof || rnd() < .5 ? cfg : '', budget: prof || rnd() < .5 ? budget : 0, timeline: prof || rnd() < .5 ? pick(['Immediate', '0–3 months', '3–6 months', '6–12 months', 'Investor (no hurry)']) : '', temperature: '', owner: pick(PEOPLE.slice(0, 6)), first_contact_minutes: st === 'New' ? 0 : ri(2, i % 6 === 0 ? 55 : 14), attempts: st === 'New' ? 0 : st === 'Contacted' ? ri(1, 3) : 3, last_activity: dago(last), stage: st })
    l.temperature = !l.budget ? 'Cold' : (l.timeline === 'Immediate' || l.timeline === '0–3 months') ? 'Hot' : l.timeline === 'Investor (no hurry)' ? 'Cold' : 'Warm'
    DB.lead.push(l)
    if (['Site visit planned', 'Site visit done', 'Negotiation', 'Booked'].includes(st)) DB.visit.push(mk('visit', { visit_id: 'SV' + (++sv), lead: l.lead_id, project: l.project_interest, visit_date: st === 'Site visit planned' ? dfwd(ri(0, 6)) : dago(ri(2, 40)), time: pick(['11:00', '12:30', '16:00', '17:30']), pick_up_arranged: rnd() < .4 ? 'Yes' : 'No', whatsapp_pin_sent: 'Yes', pre_sales_owner: l.owner, sales_manager: pick(PEOPLE.slice(6, 9)), feedback: st === 'Site visit planned' ? '' : pick(['Liked Tower A view', 'Wants higher floor', 'Price concern', 'Comparing with competitor', 'Ready to book']), status: st === 'Site visit planned' ? 'Planned' : 'Done' }))
    if (['Negotiation', 'Booked'].includes(st)) DB.opp.push(mk('opp', { opportunity: 'OP' + (++op), lead: l.lead_id, unit: '', quoted_value: budget, discount: pick([0, 0.5, 1, 1.5, 2.5]), stage: st === 'Booked' ? 'Won' : pick(['Negotiation', 'Quotation sent']), loss_reason: '—', owner: pick(PEOPLE.slice(6, 9)), expected_close: dfwd(ri(-5, 45)) }))
  }
  // duplicate mobile edge case + SLA breach + cross-channel conflict
  DB.lead[20].mobile = DB.lead[3].mobile; DB.lead[20].stage = 'New'; DB.lead[20].source = 'Facebook lead form'
  DB.lead[4].stage = 'New'; DB.lead[4].first_contact_minutes = 0
  DB.lead[33].source = 'Channel partner'; DB.lead[34].mobile = DB.lead[33].mobile; DB.lead[34].source = 'Walk-in'
  EDGE.dupLead = DB.lead[20].lead_id
}

// ---------- leasing ----------
function leasing() {
  DB.building = [mk('building', { building: 'GAL-MAIN', business_entity: 'BE1201', floors: 4, leasable_area_sq_ft: 0, profit_centre: 'PC1201', status: 'Active' }), mk('building', { building: 'ABT-T1', business_entity: 'BE1202', floors: 2, leasable_area_sq_ft: 0, profit_centre: 'PC1202', status: 'Active' })]
  const BR = ['Maison Verre', 'Aurelio Café', 'Kalpa Jewels', 'Northline Denim', 'Saffron Table', 'Pixel Arcade', 'Luxe Timepieces', 'Urban Loom', 'Cinéma Grand (anchor)', 'Velvet Spa', 'Hearth & Home', 'Brew Lab', 'Atelier Rasa', 'Gadget Hub', 'Silk Route Sarees', 'Little Explorers', 'The Perfumery', 'Optique Royale', 'Green Bowl', 'Stride Footwear', 'Zest Juices', 'Book Nook', 'Fit Club', 'Royal Biryani House', 'Travel Desk ABT', 'Chai Point ABT', 'Medi Plus ABT', 'Snack Stop ABT', 'Mobile Care ABT', 'Cash Point ABT', 'Book Stall ABT', 'Ticket Lounge ABT']
  DB.rentobj = []; DB.tenant = []; DB.lease = []; DB.deposit = []; DB.possales = []; DB.rentinv = []; DB.notice = []
  let t = 300000, lc = 1201000, sd = 1300, ts = 55000, ri0 = 660000, nt = 40
  for (let i = 0; i < 32; i++) {
    const mall = i < 24; const bld = mall ? 'GAL-MAIN' : 'ABT-T1'
    const usage = mall ? (i === 8 ? 'Anchor' : [1, 4, 11, 18, 20, 23].includes(i) ? 'F&B' : 'Retail') : i % 3 === 0 ? 'Kiosk' : 'Retail'
    const area = usage === 'Anchor' ? 28000 : usage === 'Kiosk' ? 180 : mall ? ri(9, 42) * 100 : ri(3, 8) * 100
    const ro = mk('rentobj', { rental_unit: (mall ? 'GAL-' : 'ABT-') + ['G', 'F1', 'F2', 'F3'][i % 4] + '-' + String(i + 1).padStart(2, '0'), building: bld, floor: ['G', 'F1', 'F2', 'F3'][i % 4], area_sq_ft: area, usage, pooled_space: 'No', occupancy: i === 22 || i === 30 ? 'Vacant' : i === 21 ? 'Fit-out' : 'Occupied', status: 'Active' })
    DB.rentobj.push(ro)
    if (ro.occupancy === 'Vacant') continue
    const tn = mk('tenant', { tenant: 'T' + (++t), brand_name: BR[i], legal_entity: BR[i].replace(/ \(anchor\)| ABT/, '') + ' Retail Pvt Ltd', pan: pan('C'), category: usage === 'F&B' ? 'F&B' : usage === 'Anchor' ? 'Entertainment' : i === 2 || i === 6 ? 'Luxury' : 'Fashion', billing_address: 'Lucknow', status: 'Active' })
    DB.tenant.push(tn)
    const model = usage === 'Anchor' ? 'Minimum guarantee' : usage === 'F&B' ? 'MG + PRS' : mall && i % 5 === 0 ? 'Pure revenue share' : 'Fixed rent'
    const mg = model === 'Pure revenue share' ? 0 : usage === 'Anchor' ? 85 : mall ? ri(140, 260) : ri(90, 160)
    const prs = model === 'Fixed rent' ? 0 : model === 'Pure revenue share' ? 14 : usage === 'Anchor' ? 10 : 8
    const start = dago(ri(200, 1500)); const end = iso(addD(new Date(start), 365 * (usage === 'Anchor' ? 15 : 9)))
    const yrs = Math.floor(days(start, TODAY_ISO) / 365); const esc = Math.pow(1.15, Math.floor(yrs / 3))
    const rent = Math.round(area * mg * esc)
    const L = mk('lease', { contract: 'LC' + (++lc), tenant: tn.tenant, rental_unit: ro.rental_unit, area_sq_ft: area, rent_model: model, mg_rent_sq_ft: Math.round(mg * esc), revenue_share: prs, cam_sq_ft: mall ? 65 : 30, escalation: 15, escalation_every_years: 3, security_deposit_months: usage === 'Anchor' ? 6 : 3, lock_in_months: usage === 'Anchor' ? 60 : 36, start_date: start, end_date: i === 14 ? dfwd(48) : end, notice_period_months: 3, monthly_rent: rent, status: 'Active' })
    DB.lease.push(L)
    const dep = Math.max(rent, Math.round(area * 120)) * L.security_deposit_months
    DB.deposit.push(mk('deposit', { deposit: 'SDC' + (++sd), lease: L.contract, amount: dep, received: i === 21 ? Math.round(dep * .5) : dep, refundable_on: L.end_date, status: i === 21 ? 'Partly received' : 'Received' }))
    let turnover = 0
    if (prs) {
      const sales = usage === 'Anchor' ? ri(220, 320) * 100000 : ri(12, 75) * 100000
      const missing = i === 18
      DB.possales.push(mk('possales', { report: 'TS' + (++ts), lease: L.contract, month: 'Nov-26', gross_sales: missing ? 0 : sales, source: i % 2 ? 'POS API' : 'Tenant upload', variance_vs_last_year: missing ? 0 : +(rnd() * 30 - 10).toFixed(1), status: missing ? 'Disputed' : 'Validated' }))
      const share = Math.round(sales * prs / 100)
      turnover = missing ? 0 : model === 'Minimum guarantee' ? Math.max(0, share - rent) : model === 'MG + PRS' ? share : share
    }
    const baseRent = model === 'Pure revenue share' ? 0 : rent
    const cam = area * L.cam_sq_ft; const elec = usage === 'Kiosk' ? 4200 : ri(18, 140) * 1000
    const gst = Math.round((baseRent + turnover + cam) * .18)
    const tot = baseRent + turnover + cam + elec + gst
    const over = i % 7 === 3
    DB.rentinv.push(mk('rentinv', { invoice: 'RI' + (++ri0), lease: L.contract, month: 'Dec-26', rent: baseRent, turnover_rent: turnover, cam, electricity: elec, gst, total: tot, due_date: over ? dago(9) : dfwd(5), paid: over ? 0 : i % 3 === 0 ? tot : 0, status: over ? 'Overdue' : i % 3 === 0 ? 'Paid' : 'Posted' }))
    if (i === 14) { L.status = 'Notice given'; DB.notice.push(mk('notice', { notice: 'NT' + (++nt), lease: L.contract, type: 'Tenant notice', given_on: dago(42), effective: dfwd(48), within_lock_in: 'No', status: 'Given' })) }
    if (i === 6) DB.notice.push(mk('notice', { notice: 'NT' + (++nt), lease: L.contract, type: 'Renewal', given_on: dago(20), effective: dfwd(100), within_lock_in: 'No', status: 'Renewed' }))
  }
  DB.building[0].leasable_area_sq_ft = DB.rentobj.filter(r => r.building === 'GAL-MAIN').reduce((a, r) => a + r.area_sq_ft, 0)
  DB.building[1].leasable_area_sq_ft = DB.rentobj.filter(r => r.building === 'ABT-T1').reduce((a, r) => a + r.area_sq_ft, 0)
  DB.hotelfc = ['Jan-27', 'Feb-27', 'Mar-27'].map((m, i) => { const ob = [2640, 2310, 2890][i]; const adr = [12400, 11800, 13250][i]; return mk('hotelfc', { forecast: 'HF' + (101 + i), month: m, rooms_available: 3720, rooms_on_books: ob, adr, occupancy: +(ob / 3720 * 100).toFixed(1), revpar: Math.round(adr * ob / 3720), status: 'Uploaded' }) })
}

// ---------- facility (handed over Aurum Residency) ----------
function facility() {
  DB.fmcust = []; DB.meter = []; DB.cam = []
  let fm = 50000, mr = 880000, fi = 72000
  for (let i = 0; i < 64; i++) {
    const area = pick([1450, 1850, 2350, 3200]); const name = person()
    const c = mk('fmcust', { fm_customer: 'FM' + (++fm), name, unit: `AR-${pick(['A', 'B', 'C', 'D'])}-${ri(1, 14)}${String(ri(1, 4)).padStart(2, '0')}`, project: '1103', area_sq_ft: area, meter_no: 'EB' + ri(100000, 999999), ship_to_address: 'Aurum Residency, Lucknow', status: 'Active' })
    DB.fmcust.push(c)
    const prevE = ri(12000, 40000); const eu = i === 9 ? 2980 : i === 17 ? -40 : ri(180, 820)
    const prevD = ri(800, 3000); const du = ri(5, 60)
    DB.meter.push(mk('meter', { reading: 'MR' + (++mr), fm_customer: c.fm_customer, meter: 'EB', previous: prevE, current: prevE + eu, units: eu, read_on: dago(ri(0, 3)), status: eu < 0 || eu > 2000 ? 'Suspect' : 'Valid' }))
    DB.meter.push(mk('meter', { reading: 'MR' + (++mr), fm_customer: c.fm_customer, meter: 'DG', previous: prevD, current: prevD + du, units: du, read_on: dago(ri(0, 3)), status: 'Valid' }))
    const cam = Math.round(area * 4.25); const eb = Math.max(0, eu) * 8.5; const dg = du * 24; const park = i % 4 === 0 ? 1500 : 0
    const lpf = i % 9 === 2 ? Math.round(cam * 0.18 * 45 / 365) : 0
    const gst = cam + park > 7500 ? Math.round((cam + park) * .18) : 0
    DB.cam.push(mk('cam', { invoice: 'FMI' + (++fi), fm_customer: c.fm_customer, month: 'Dec-26', cam, electricity_units: Math.max(0, eu), electricity: Math.round(eb), dg_units: du, dg, parking: park, late_payment_interest: lpf, gst, total: Math.round(cam + eb + dg + park + lpf + gst), status: eu < 0 || eu > 2000 ? 'Billing block' : 'Draft' }))
  }
}

// ---------- projects, procurement, quality, infra ----------
function projects() {
  DB.proj = [
    mk('proj', { project: 'P-1101', description: 'The Crest — 3 towers, 24 floors', project_code: '1101', built_up_area_sq_ft: 1480000, saleable_area_sq_ft: 1132800, start: '2025-04-01', finish: '2029-03-31', rera_completion: '2029-06-30', status: 'Released' }),
    mk('proj', { project: 'P-1102', description: 'Aurum Villas — phases 1 and 2', project_code: '1102', built_up_area_sq_ft: 0, saleable_area_sq_ft: 140400, start: '2025-01-15', finish: '2027-09-30', rera_completion: '2028-03-31', status: 'Released' }),
    mk('proj', { project: 'P-1301', description: 'Ring Road Package-3 (HAM, 14.2 km)', project_code: '1301', built_up_area_sq_ft: 0, saleable_area_sq_ft: 0, start: '2025-10-01', finish: '2027-12-31', rera_completion: '', status: 'Released' }),
  ]
  const W = [['P-1101.A', 'P-1101', 'Tower A — structure and finishes', 682000000, 512000000, 441000000, 38000000], ['P-1101.B', 'P-1101', 'Tower B — structure and finishes', 845000000, 790000000, 412000000, 52000000], ['P-1101.C', 'P-1101', 'Tower C — structure and finishes', 902000000, 361000000, 158000000, 41000000],
    ['P-1101.INF', 'P-1101', 'Site infrastructure, STP, roads', 214000000, 138000000, 96000000, 12000000], ['P-1101.AMN', 'P-1101', 'Clubhouse and amenities', 168000000, 41000000, 12000000, 6000000],
    ['P-1102.P1', 'P-1102', 'Villas phase 1 development', 312000000, 298000000, 286000000, 0], ['P-1102.P2', 'P-1102', 'Villas phase 2 development', 226000000, 88000000, 31000000, 9000000],
    ['P-1301.EW', 'P-1301', 'Earthwork and sub-grade', 410000000, 362000000, 288000000, 41000000], ['P-1301.PAV', 'P-1301', 'Pavement (GSB, WMM, DBM, BC)', 980000000, 512000000, 196000000, 60000000], ['P-1301.STR', 'P-1301', 'Structures (culverts, minor bridges)', 360000000, 140000000, 62000000, 18000000]]
  DB.wbs = W.map(([w, p, d, b, c, a, adv]) => mk('wbs', { wbs: w, project: p, description: d, level: 2, budget: b, committed: c, actual: a, advance_paid: adv, status: 'Released' }))
  DB.activity = []; DB.milestone = []
  const ST = ['Foundation', '5th slab', '10th slab', '15th slab', '20th slab', 'Top slab', 'Brickwork and plaster']
  const done = { A: 4, B: 3, C: 2 }
  for (const t of ['A', 'B', 'C']) ST.forEach((s, i) => {
    const status = i < done[t] ? 'Completed' : i === done[t] ? 'In progress' : 'Not started'
    const pf = dfwd(-300 + i * 120 + (t === 'B' ? 90 : t === 'C' ? 200 : 0))
    DB.activity.push(mk('activity', { activity: `ACT-${t}-${i + 1}0`, wbs: `P-1101.${t}`, description: `Tower ${t} — ${s}`, duration_days: 60, link: 'FS', planned_start: iso(addD(new Date(pf), -60)), planned_finish: pf, actual_finish: status === 'Completed' ? dago(STAGE_DATE['CR-' + t][i + 2] || 10) : '', progress: status === 'Completed' ? 100 : status === 'In progress' ? ri(35, 85) : 0, status: status === 'In progress' && pf < TODAY_ISO ? 'Delayed' : status }))
    DB.milestone.push(mk('milestone', { milestone: `MS-${t}-${i + 3}`, wbs: `P-1101.${t}`, description: `Tower ${t} — ${s} (billing milestone ${i + 3})`, billing: 10, poc: [10, 25, 40, 55, 70, 80, 90][i], baseline_date: pf, forecast_date: status === 'Completed' ? '' : iso(addD(new Date(pf), t === 'B' && i === 3 ? 40 : 0)), actual_date: status === 'Completed' ? dago(STAGE_DATE['CR-' + t][i + 2] || 10) : '', status: status === 'Completed' ? 'Achieved' : pf < TODAY_ISO ? 'Delayed' : 'Open' }))
  })
  // Tower B 15th slab cast yesterday but QC checklist pending → mass invoice must wait
  DB.costplan = []; let cp = 100
  for (const w of DB.wbs) for (const ce of ['Civil', 'Structure steel', 'RMC', 'Finishes', 'MEP']) DB.costplan.push(mk('costplan', { line: 'CPL' + (++cp), wbs: w.wbs, cost_element: ce, version: 'V0 original', planned: Math.round(w.budget * { Civil: .3, 'Structure steel': .22, RMC: .2, Finishes: .16, MEP: .12 }[ce]), status: 'Active' }))
  DB.budsup = [mk('budsup', { request: 'BS41', wbs: 'P-1101.B', reason: 'Rate escalation', amount: 64000000, status: 'Requested' }), mk('budsup', { request: 'BS40', wbs: 'P-1301.EW', reason: 'Scope change', amount: 18000000, status: 'Approved' })]
  // infra
  DB.infracon = [mk('infracon', { contract: 'IC11', client: 'State Highway Authority', project: '1301', contract_value: 1850000000, mobilisation_advance: 185000000, retention: 5, advance_recovery: 10, start: '2025-10-01', finish: '2027-12-31', status: 'Active' })]
  const B = [['BOQ-1.01', 'Clearing and grubbing', 'sq.m', 412000, 18], ['BOQ-2.01', 'Embankment with borrow earth', 'cu.m', 386000, 420], ['BOQ-2.04', 'Sub-grade', 'cu.m', 142000, 510], ['BOQ-3.01', 'Granular sub-base (GSB)', 'cu.m', 96000, 1620], ['BOQ-3.02', 'Wet mix macadam (WMM)', 'cu.m', 88000, 1880], ['BOQ-4.01', 'Dense bituminous macadam (DBM)', 'cu.m', 42000, 8400], ['BOQ-4.02', 'Bituminous concrete (BC)', 'cu.m', 18500, 9800], ['BOQ-6.01', 'Box culverts', 'each', 34, 2850000], ['BOQ-6.03', 'Minor bridges', 'each', 4, 48000000], ['BOQ-8.01', 'Road marking and signage', 'rm', 28400, 420]]
  DB.boq = B.map(([b, d, u, q, r], i) => mk('boq', { boq_item: b, contract: 'IC11', description: d, unit: u, contract_qty: q, rate: r, chainage: `Km ${i}+000 – ${i + 4}+200`, version: i === 2 ? 'V2 (variation)' : 'V1', executed_qty: Math.round(q * [0.98, 0.86, 0.72, 0.41, 0.33, 0.12, 0, 0.62, 0.25, 0][i]), status: 'Active' }))
  DB.rabill = []; let cum = 0
  for (let n = 1; n <= 9; n++) { const sub = ri(62, 118) * 1000000; const cert = n === 9 ? 0 : Math.round(sub * pick([0.94, 0.97, 1, 0.92])); const ret = Math.round(cert * .05); const adv = Math.round(cert * .10); const gst = Math.round(cert * .18); cum += cert
    DB.rabill.push(mk('rabill', { ra_bill: 'RA' + (100 + n), contract: 'IC11', bill_no: n, period_to: dago((9 - n) * 30 + 5), submitted: sub, certified: cert, retention: ret, advance_recovery: adv, gst, net_receivable: cert + gst - ret - adv, status: n === 9 ? 'Submitted' : n === 8 ? 'Certified' : n === 7 ? 'Invoiced' : 'Paid' })) }
}
function procurement() {
  const M = [['CEM-OPC53', 'Cement OPC 53 grade', 'Construction material', 'A (general)', 'Bag', 365], ['STL-TMT16', 'TMT bar Fe550D 16 mm', 'Construction material', 'A (general)', 'MT', 61500], ['STL-TMT25', 'TMT bar Fe550D 25 mm', 'Construction material', 'A (general)', 'MT', 60800], ['RMC-M40', 'Ready-mix concrete M40', 'Construction material', 'A (general)', 'cu.m', 6450], ['AAC-200', 'AAC blocks 200 mm', 'Construction material', 'A (general)', 'cu.m', 3900],
    ['TIL-ITAL', 'Italian marble (Statuario)', 'Construction material', 'A (general)', 'sq.m', 9800], ['ELE-CBL4', 'FR copper cable 4 sq.mm', 'Construction material', 'B (department)', 'rm', 82], ['PLB-CPVC', 'CPVC pipe 25 mm', 'Construction material', 'B (department)', 'rm', 210], ['HVAC-VRF', 'VRF outdoor unit 16 HP', 'Construction material', 'B (department)', 'nos', 612000], ['LFT-MRL', 'MRL passenger lift 13 pax', 'Construction material', 'B (department)', 'nos', 3450000],
    ['FIR-SPR', 'Sprinkler heads', 'Construction material', 'B (department)', 'nos', 340], ['SRV-CIVIL', 'Civil works (labour + material)', 'Service', 'A (general)', 'sq.m', 0], ['SRV-SHUT', 'Shuttering and formwork', 'Service', 'A (general)', 'sq.m', 0], ['BIT-VG30', 'Bitumen VG-30', 'Construction material', 'A (general)', 'MT', 48200], ['AGG-20', 'Aggregate 20 mm', 'Construction material', 'A (general)', 'cu.m', 1450]]
  DB.mat = M.map(([m, d, t, c, u, p]) => mk('mat', { material: m, description: d, type: t, category: c, uom: u, project: m.startsWith('BIT') || m.startsWith('AGG') ? '1301' : '1101', profit_centre: m.startsWith('BIT') || m.startsWith('AGG') ? 'PC1301' : 'PC1101', std_price: p, status: 'Active' }))
  const V = [['UltraTech Lucknow Depot', 'Material supplier', 'Small'], ['Shree Steel Traders', 'Material supplier', '—'], ['Awadh RMC', 'Material supplier', 'Micro'], ['Nirmaan Infra Contractors', 'Civil contractor', '—'], ['Kalyan MEP Services', 'MEP contractor', 'Small'], ['Sigma Lifts India', 'Material supplier', '—'], ['Marmo Imports', 'Material supplier', '—'], ['Desai Structural Consultants', 'Consultant', 'Micro'], ['Gomti Formwork', 'Civil contractor', 'Micro'], ['Highway Builders JV', 'Civil contractor', '—'], ['Ram Prakash (land seller)', 'Land seller', '—'], ['Shanti Devi & others (land sellers)', 'Land seller', '—'], ['Bharat Bitumen', 'Material supplier', 'Medium'], ['Lucknow Aggregates', 'Material supplier', 'Micro'], ['CoolAir HVAC', 'MEP contractor', 'Small'], ['SafeFire Systems', 'MEP contractor', 'Micro']]
  DB.vend = V.map(([n, t, ms], i) => { const p = pan(t === 'Land seller' ? 'P' : 'C'); return mk('vend', { vendor: 'V' + (200001 + i), name: n, type: t, pan: p, gstin: t === 'Land seller' ? '' : '09' + p + '1Z' + ri(1, 9), msme_class: ms, udyam_no: ms !== '—' ? 'UDYAM-UP-50-' + ri(1000000, 9999999) : '', bank_verified: i === 4 ? 'No' : 'Yes', tds_section: t === 'Consultant' ? '194J' : t.includes('contractor') ? '194C' : t === 'Land seller' ? '194IA' : '194Q', purchases_ytd: t === 'Material supplier' ? ri(8, 140) * 1000000 : ri(1, 30) * 1000000, status: i === 8 ? 'Blocked' : 'Active' }) })
  DB.vend[14].udyam_no = '' // MSME without Udyam → edge
  DB.pr = []; DB.po = []; DB.gate = []; DB.grn = []; DB.lot = []; DB.apinv = []
  let prn = 10040000, pon = 4500030000, gen = 770000, grn = 5000200000, il = 890000, ap = 5100001000
  const sup = DB.vend.filter(v => v.type === 'Material supplier' || v.type.includes('contractor'))
  for (let i = 0; i < 26; i++) {
    const m = DB.mat[i % DB.mat.length]; const v = m.material.startsWith('SRV') ? DB.vend[i % 2 ? 3 : 8] : m.material.startsWith('ELE') || m.material.startsWith('PLB') || m.material.startsWith('FIR') ? DB.vend[i % 2 ? 4 : 15] : m.material.startsWith('HVAC') ? DB.vend[14] : m.material.startsWith('LFT') ? DB.vend[5] : m.material.startsWith('TIL') ? DB.vend[6] : m.material.startsWith('STL') ? DB.vend[1] : m.material.startsWith('RMC') ? DB.vend[2] : m.material.startsWith('BIT') ? DB.vend[12] : m.material.startsWith('AGG') ? DB.vend[13] : DB.vend[0]
    const qty = m.uom === 'MT' ? ri(20, 120) : m.uom === 'Bag' ? ri(2000, 9000) : m.uom === 'nos' ? ri(2, 40) : ri(100, 900)
    const rate = m.std_price || ri(650, 1400); const val = qty * rate
    const wbs = m.project === '1301' ? 'P-1301.PAV' : `P-1101.${'ABC'[i % 3]}`
    const prs = i < 4 ? 'Released' : 'Converted'
    DB.pr.push(mk('pr', { pr: 'PR' + (++prn), project: m.project, wbs, material: m.material, qty, value: val, requested_by: pick(PEOPLE), approver: val > 2500000 ? 'CFO' : 'Project Manager', mail_sent: 'Yes', status: i < 2 ? 'Draft' : prs }))
    if (i < 4) continue
    const rel = val > 20000000 ? 'L3' : val > 2500000 ? 'L2' : 'L1'
    const st = i === 5 || i === 9 ? 'Pending release' : i % 4 === 0 ? 'Closed' : i % 3 === 0 ? 'Partly received' : 'Released'
    const po = mk('po', { po: 'PO' + (++pon), vendor: v.vendor, project: m.project, type: m.type === 'Service' ? 'Work order' : 'Material PO', material_service: m.material, qty, rate, value: val, lines_with_same_project: 'Yes', release_level: rel, printed_e_mailed: st === 'Pending release' ? 'No' : 'Yes', status: st })
    DB.po.push(po)
    if (st === 'Pending release' || m.type === 'Service') continue
    const g = mk('gate', { gate_entry: 'GE' + (++gen), project: m.project, vehicle_no: vehicle(), vendor: v.vendor, po: po.po, challan_no: 'CH/' + ri(1000, 9999), in_time: pick(['09:15', '10:40', '13:05', '15:30']), status: 'GRN done' })
    DB.gate.push(g)
    const gq = st === 'Partly received' ? Math.round(qty * .6) : qty
    const gr = mk('grn', { grn: 'GRN' + (++grn), po: po.po, gate_entry: g.gate_entry, material: m.material, qty: gq, stock_type: 'Quality inspection', posting_date: dago(ri(1, 40)), status: 'Posted' })
    DB.grn.push(gr)
    const pend = i % 5 === 2
    const cat = m.category
    DB.lot.push(mk('lot', { lot: 'IL' + (++il), grn: gr.grn, material: m.material, category: cat, lab_result: pend ? 'Pending' : i === 13 ? 'Out of spec' : 'Within spec', dept_qc: cat.startsWith('B') ? (pend ? 'Pending' : 'Approved') : '—', qc_head: pend ? 'Pending' : i === 13 ? 'Rejected' : 'Approved', usage_decision: pend ? 'Pending' : i === 13 ? 'Reject' : 'Accept', deviation_remark: '', pending_hours: pend ? ri(20, 80) : 0, status: pend ? 'Open' : 'Decided' }))
    if (!pend) gr.stock_type = i === 13 ? 'Blocked' : 'Unrestricted'
  }
  // invoices: material 3-way + contractor RA bills
  for (const po of DB.po.filter(p => p.status !== 'Pending release')) {
    const v = DB.vend.find(x => x.vendor === po.vendor); const ra = po.type === 'Work order'
    const taxable = ra ? Math.round(po.value * .35) : DB.grn.filter(g => g.po === po.po).reduce((a, g) => a + g.qty * po.rate, 0); if (!taxable) continue
    const varr = po.po.endsWith('7') ? 1.024 : 1; const tx = Math.round(taxable * varr)
    const g = Math.round(tx * (po.material_service.startsWith('CEM') ? .28 : .18))
    const tds = Math.round(tx * (ra ? .02 : v.tds_section === '194Q' && v.purchases_ytd > 5000000 ? .001 : 0))
    const ret = ra ? Math.round(tx * .05) : 0; const adv = ra ? Math.round(tx * .1) : 0
    const idate = dago(ri(3, 55)); const dd = iso(addD(new Date(idate), v.msme_class !== '—' ? 45 : 60))
    const block = varr > 1 ? 'Price variance' : DB.apinv.length === 6 ? 'GST code mismatch' : '—'
    DB.apinv.push(mk('apinv', { invoice_doc: String(++ap), vendor: v.vendor, po_wo: po.po, vendor_invoice_no: (ra ? 'RA/' : 'INV/') + ri(100, 999) + '/26-27', invoice_date: idate, type: ra ? 'Contractor RA bill' : 'Material (3-way)', taxable: tx, gst: g, gst_code: block === 'GST code mismatch' ? 'I5 IGST 18%' : 'C9 CGST+SGST 18%', tds, retention: ret, advance_recovery: adv, net_payable: tx + g - tds - ret - adv, due_date: dd, msme_days_to_45: v.msme_class !== '—' ? days(TODAY_ISO, dd) : 0, block, status: block !== '—' ? 'Blocked' : DB.apinv.length % 5 === 0 ? 'Paid' : 'Posted' }))
  }
  DB.payrun = [mk('payrun', { run_id: 'PR-1210', run_date: dago(6), bank: 'ICI01', invoices: 9, amount: 48200000, maker: 'Accounts Payable', checker: 'CFO', utrs_received: 9, status: 'Paid' })]
  DB.stock = DB.mat.filter(m => m.type !== 'Service').map(m => { const u = ri(20, 600); return mk('stock', { material: m.material, project: m.project, unrestricted: u, quality: DB.grn.filter(g => g.material === m.material && g.stock_type === 'Quality inspection').reduce((a, g) => a + g.qty, 0), blocked: DB.grn.filter(g => g.material === m.material && g.stock_type === 'Blocked').reduce((a, g) => a + g.qty, 0), value: u * m.std_price, last_movement: dago(ri(0, 25)), status: 'Active' }) })
  // RFI, DPR, checklists
  DB.rfi = []; DB.checklist = []; DB.dpr = []
  let rf = 7000, qc = 42000, dp = 51000
  const acts = DB.activity.filter(a => a.status !== 'Not started')
  acts.forEach((a, i) => {
    const r = mk('rfi', { rfi: 'RFI' + (++rf), project: '1101', activity: a.activity, location: a.description.split(' — ')[0] + ', grid ' + pick(['A1–A6', 'B2–B8', 'C1–C4']), quantity_no_l_b_h: `1 × 42.5 × 28.0 × 0.20`, qty: 238, contractor: 'V200004', inspection_date: dago(ri(0, 12)), checklist: a.status === 'Completed' ? 'Submitted' : 'Draft', status: a.status === 'Completed' ? 'Approved' : 'Raised' })
    DB.rfi.push(r)
    const ok = a.status === 'Completed'
    DB.checklist.push(mk('checklist', { checklist: 'QC' + (++qc), rfi: r.rfi, activity: a.activity, points: 18, ok: ok ? 17 : 12, not_ok: ok ? 0 : 2, na: 1, photos: ok ? 9 : 4, revision: i % 4 === 1 ? 1 : 0, qc_head_decision: ok ? 'Approved' : 'Pending', status: ok ? 'Approved' : 'Draft' }))
    for (let d = 0; d < 3; d++) DB.dpr.push(mk('dpr', { dpr: 'DPR' + (++dp), project: '1101', date: dago(d), activity: a.activity, qty_done: ri(40, 180), unit: 'cu.m', manpower: ri(60, 220), rfi: r.rfi, remarks: d === 1 && i === 2 ? 'Rain stoppage' : 'Normal', status: d === 0 ? 'Submitted' : 'Approved' }))
  })
  // tower B 15th slab: activity done on site, checklist submitted but QC head pending
  const b15 = DB.activity.find(a => a.activity === 'ACT-B-40'); b15.progress = 100; b15.status = 'In progress'
  const rB = DB.rfi.find(r => r.activity === 'ACT-B-40'); rB.checklist = 'Submitted'; rB.status = 'Inspected'
  const cB = DB.checklist.find(c => c.activity === 'ACT-B-40'); cB.ok = 18; cB.not_ok = 0; cB.na = 0; cB.photos = 11; cB.status = 'Submitted'; cB.qc_head_decision = 'Pending'
  EDGE.pendingSlab = 'ACT-B-40'
}
function land() {
  const L = [['Bhakhamau', '412, 413/1, 415', 18.5, 3, 'V200011', 248000000, 60000000, 'Approved', 'Matched', 'Stock in trade', 'Yes', 'Deed registered'], ['Malhaur', '88, 89', 9.2, 2, 'V200012', 121000000, 0, 'Approved', 'Mismatch', 'Stock in trade', 'No', 'Owner check'], ['Chinhat', '1021/2', 4.1, 1, 'V200011', 52000000, 0, 'Pending', 'Pending', 'Capitalised', 'No', 'Legal review'],
    ['Juggaur', '301–306', 26.0, 6, 'V200012', 342000000, 0, 'Sent back', 'Pending', 'Stock in trade', 'No', 'Draft'], ['Ujariyaon', '55/3', 6.6, 2, 'V200011', 84000000, 20000000, 'Approved', 'Matched', 'Stock in trade', 'No', 'Advance paid'], ['Sultanpur Rd km 6', '210, 211', 12.4, 4, 'V200012', 166000000, 0, 'Approved', 'Matched', 'Stock in trade', 'No', 'Legal approved']]
  DB.land = L.map(([v, k, a, o, s, d, adv, lg, oc, tr, du, st], i) => mk('land', { land_id: 'LND' + (101 + i), village: v, khasra_nos: k, area_bigha: a, owners: o, khatauni_fasli_year: '1434', chain_of_deeds: ri(1, 4), seller_vendor: s, deal_value: d, advance_paid: adv, legal_status: lg, owner_check: oc, treatment: tr, deed_uploaded: du, status: st }))
  DB.landowner = []; let lo = 1000
  for (const l of DB.land) { const shares = l.owners === 1 ? [100] : l.owners === 2 ? [50, 50] : l.owners === 3 ? [40, 30, 30] : l.owners === 4 ? [25, 25, 25, 25] : [20, 20, 15, 15, 15, 15]
    shares.forEach((s, j) => { const nm = person(); const mismatch = l.owner_check === 'Mismatch' && j === 1
      DB.landowner.push(mk('landowner', { owner_line: 'LO' + (++lo), land: l.land_id, owner_name: nm, share: l.land_id === 'LND104' && j === 0 ? 25 : s, pan: pan('P'), aadhaar_name: nm, bank_account_name: mismatch ? nm.split(' ')[0] + ' ' + pick(LAST) : nm, match: mismatch ? 'Mismatch' : l.owner_check === 'Pending' ? 'Pending' : 'Matched', status: 'Active' })) }) }
}
function finance() {
  const bk = Object.fromEntries(DB.bank.map(b => [b.account_id, b]))
  const rc = DB.rcpt.filter(r => r.status === 'Posted').reduce((a, r) => a + r.amount, 0)
  bk.ICI02.balance = Math.round(rc * .7 * .18); bk.ICI01.balance = 184000000; bk.ICI03.balance = 21400000; bk.SBI01.balance = -96000000; bk.SBI02.balance = 61000000; bk.PNB01.balance = 42800000; bk.PNB02.balance = 118000000
  // revenue recognition per tower (Ind AS 115 POC with ICAI thresholds)
  DB.revrec = []
  for (const t of DB.tower.filter(x => x.project === '1101')) {
    const w = DB.wbs.find(x => x.wbs === 'P-1101.' + t.tower.slice(-1))
    const est = w.budget; const inc = w.actual; const poc = +(inc / est * 100).toFixed(1)
    const bks = DB.booking.filter(b => b.unit.startsWith(t.tower) && b.agreement_status !== 'Not executed' && !b.status.startsWith('Cancel'))
    const sold = bks.reduce((a, b) => a + b.agreement_value, 0)
    const rev = poc >= 25 ? Math.round(sold * poc / 100) : 0; const earlier = Math.round(rev * .86)
    DB.revrec.push(mk('revrec', { project: '1101', tower: t.tower, method: 'POC (Ind AS 115 — over time)', estimated_cost: est, cost_incurred: inc, poc, sold_value: sold, revenue_to_date: rev, revenue_booked_earlier: earlier, revenue_this_period: rev - earlier, status: 'Simulated' }))
  }
  const v = DB.booking.filter(b => b.unit.startsWith('AV-P1') && b.status === 'Possession').reduce((a, b) => a + b.agreement_value, 0)
  DB.revrec.push(mk('revrec', { project: '1102', tower: 'AV-P1', method: 'On possession', estimated_cost: 312000000, cost_incurred: 286000000, poc: 91.7, sold_value: v, revenue_to_date: v, revenue_booked_earlier: Math.round(v * .7), revenue_this_period: v - Math.round(v * .7), status: 'Simulated' }))
  const rev = DB.revrec.reduce((a, r) => a + r.revenue_this_period, 0)
  const rent = DB.rentinv.reduce((a, r) => a + r.rent + r.turnover_rent, 0); const cam = DB.cam.reduce((a, c) => a + c.cam, 0); const intr = DB.interest.filter(i => i.status === 'Billed').reduce((a, i) => a + i.interest, 0)
  const cost = Math.round(rev * .68)
  DB.fs = [['Revenue from operations — unit sales (POC)', rev], ['Revenue from operations — rent and CAM', rent + cam], ['Revenue — infra RA bills', DB.rabill.filter(r => r.status === 'Invoiced').reduce((a, r) => a + r.certified, 0)], ['Other income — interest on delayed payment', intr], ['Cost of construction recognised', -cost], ['Employee benefits expense', -21400000], ['Finance costs', -38600000], ['Depreciation', -6200000], ['Other expenses (marketing, brokerage)', -18900000]]
    .map(([l, m]) => mk('fs', { line: l, current_month: m, ytd: Math.round(m * 8.4), status: 'Active' }))
}

export function seedHero() { units(); sales(); crm(); leasing(); facility(); projects(); procurement(); land(); finance() }
export { TABLES }
