// Copy for lead desk, inventory, booking, demands, collections, changes, possession and facility billing.
export const salesText = {
  inv: {
    units: 'Units released', available: 'Available', sold: 'Booked / sold', unsold: 'Unsold value', unsoldHint: 'at current price list', holds: '{n} on hold', floor: 'Floor', legend: 'Legend',
    releaseHolds: 'Release expired holds', released: '{n} expired holds released to inventory', noExpired: 'No expired holds',
    unit: 'Unit {unit}', type: 'Type', carpet: 'Carpet area (RERA)', super: 'Super area', facing: 'Facing', parking: 'Covered parking', status: 'Status', holdTill: 'Hold till', bookedBy: 'Booked by',
    price: 'Indicative price', hold: 'Hold 48 h', book: 'Book this unit', hours: 'Hold hours', held: 'Unit {unit} held till {d}', sqft: '{n} sq.ft.', slots: '{n} slots', pick: 'Pick a unit on the grid to see its price and status.',
  },
  book: {
    step1: 'Buyer', step2: 'Unit and plan', step3: 'Cost sheet', step4: 'Checks', step5: 'Booked',
    fromLead: 'From lead (negotiation)', newBuyer: '— new buyer —', name: 'Buyer name *', coApplicant: 'Co-applicant', pan: 'PAN *', mobile: 'Mobile *', residency: 'Residency', loanBank: 'Home loan bank',
    unit: 'Unit *', plan: 'Payment plan', scheme: 'Scheme', noScheme: '— none —', discount: 'Extra discount % on basic', broker: 'Channel partner', direct: '— direct —',
    basic: 'Basic sale price', plc: 'PLC + floor rise', parking: 'Car parking', other: 'Club and power back-up', less: 'Less: discount', agreement: 'Agreement value', gst: 'GST {p}%', total: 'Total consideration', ifms: 'IFMS at possession (no GST)', bookingAmt: 'Booking amount (10%)', perSqft: 'Effective rate / sq.ft. (super)',
    tdsNote: 'Buyer deducts TDS 194IA 1% on each payment (value ≥ ₹50 lakh).', checks: 'Run checks', bookNow: 'Book and collect booking amount', needApproval: 'Send discount for approval',
    booked: 'Booked {so} · receipt {rc} · allotment letter issued', sentApproval: 'Discount request {id} sent to {role}', missing: 'Fill buyer name, PAN, mobile and unit',
    after: 'Next steps for {so}', agreementBtn: 'Execute agreement for sale', agreementDone: 'Agreement {no} executed – further demands allowed', allotment: 'Allotment letter', schedule: 'Payment schedule', milestone: 'Milestone', due: 'Due %', amount: 'Amount', recent: 'Bookings this session',
  },
  dem: {
    towers: 'Construction stage by tower', stage: 'Stage', next: 'Next billing milestone', ms: 'Schedule', qc: 'QC checklist', bookings: 'Active bookings',
    pickTower: 'Tower', pickSeq: 'Milestone', eligible: 'Eligible bookings for “{m}”', check: 'Check all', run: 'Raise {n} invoices', result: '{ok} invoices raised · {skip} skipped', skipped: 'Skipped', reason: 'Reason',
    so: 'Sales order', cust: 'Customer', unit: 'Unit', value: 'Invoice value', rules: 'Rules', ready: 'Ready', recent: 'Invoices raised this session', irn: 'IRN', letter: 'Send demand letter', sent: 'Demand letter {inv} sent by e-mail and WhatsApp', b2b: 'B2B buyer – IRN generated {irn}',
    agreementSeq: 'Booking-stage demands (agreement instalment)', none: 'Nothing to bill for this milestone.',
  },
  col: {
    billed: 'Billed to date', received: 'Received', overdue: 'Overdue', efficiency: 'Collection efficiency', escrow: 'Escrow (RERA 70%)', ageing: 'Overdue ageing', buckets: ['1–30 days', '31–60 days', '61–90 days', '90+ days'],
    list: 'Overdue bookings', so: 'Sales order', cust: 'Customer', unit: 'Unit', days: 'Days', level: 'Dunning', interest: 'Interest due', actions: '',
    receipt: 'Receipt', dun: 'Dunning', waive: 'Waive interest', amount: 'Amount received ₹', mode: 'Mode', post: 'Post receipt', posted: 'Receipt {rc} posted · TDS {tds} · escrow {esc}', excess: 'Excess {amt} kept as advance',
    dunSent: '{lv} letter sent for {so}', dunApproval: 'L4 final notice for {so} sent to Sales Head for approval', waiveAsk: 'Waive {amt} interest on {so}', waiveDone: 'Interest waived on {so}', waiveRouted: 'Waiver for {so} sent to {role}',
    unidentified: 'Unidentified receipts (suspense)', mapTo: 'Map to booking', mapped: 'Receipt {rc} mapped to {so} – escrow split done', utr: 'UTR', date: 'Date',
    title: 'Record receipt for {so}', dueNow: 'Open balance {amt}', interestTitle: 'Interest on delayed payment',
  },
  chg: {
    tabs: { cancel: 'Cancellations', area: 'Area change', transfer: 'Transfer and names', shift: 'Unit shifting', new: 'New request' },
    received: 'Received till date', forfeit: 'Forfeiture (10% of agreement value)', brokerage: 'Brokerage clawback', interest: 'Interest due', gstRev: 'GST reversed by credit note', refund: 'Refund payable', approve: 'Approve cancellation', approved: 'Cancellation of {so} approved · credit note {cn} · refund {amt} · unit {unit} back in inventory',
    request: 'Request', type: 'Type', old: 'Old', newV: 'New', impact: 'Value impact', charges: 'Charges', consent: 'Written buyer consent received', approveReq: 'Approve request', done: '{req} approved', so: 'Sales order', cust: 'Customer',
    oldArea: 'Old super area', newArea: 'New super area', rate: 'Agreed rate', changePct: 'Change', debitNote: 'Debit note for billed milestones', recompute: 'Open milestones recalculated',
    create: 'Create request', reqType: 'Request type', newValue: 'New value / details', created: 'Request {req} created', pick: 'Pick a booking', noPending: 'No pending cancellations.',
  },
  pos: {
    oc: 'Occupancy / completion certificates', tower: 'Tower / phase', authority: 'Authority', duesDone: 'Dues and interest collected for {unit}', received: 'Received', list: 'Possession tracker', unit: 'Unit', cust: 'Customer', offer: 'Offer date', dues: 'Dues', snags: 'Snags', registry: 'Registry', handover: 'Hand over keys', handed: 'Keys for {unit} handed over · possession letter {no}',
    clearSnags: 'Close snags', snagsClosed: 'Snags closed for {unit}', clearDues: 'Collect dues', registryDone: 'Mark registry done', registered: 'Registry done for {unit}', tickets: 'Service tickets', ticket: 'Ticket', category: 'Category', priority: 'Priority', opened: 'Opened', sla: 'SLA', offerTowerA: 'Offer possession (project 1101, Tower A)', ocMissing: 'Tower A has no OC – possession cannot be offered',
    kpiOffered: 'Offered', kpiHanded: 'Handed over', kpiOverdue: 'Overdue > 30 days', kpiReady: 'Ready',
  },
  lead: {
    funnel: 'Funnel (all leads)', bySource: 'Leads and bookings by source', source: 'Source', leads: 'Leads', booked: 'Booked', cpl: 'Cost / lead', costBooking: 'Cost / booking', inbox: 'New-lead inbox', sla: 'SLA', capture: 'Capture inquiry',
    name: 'Name *', mobile: 'Mobile *', src: 'Source', config: 'Configuration', budget: 'Budget ₹', timeline: 'Timeline', save: 'Create lead', merged: 'Mobile exists in {id} – inquiry merged, no duplicate created', created: 'Lead {id} assigned to {owner} (round robin) · {temp}',
    call: 'Log call', connected: 'Connected', noAnswer: 'No answer', called: 'Call logged for {id}', attempt: 'Attempt {n} of 3 – next try scheduled', toFuture: '3 attempts failed – moved to Future prospect',
    advance: 'Move to', moved: '{id} → {st}', visit: 'Book site visit', visitDone: 'Site visit {sv} booked; WhatsApp location pin sent', release: 'Run 60-day dormancy job', releasedN: '{n} leads released to the common pool',
    pipeline: 'Pipeline', owner: 'Owner', temp: 'Temperature', last: 'Last activity', stage: 'Stage', conflicts: 'Channel conflicts', need: 'Profile', all: 'All leads',
  },
  fm: {
    readings: 'Meter readings this cycle', suspect: 'Suspect readings', camRun: 'Facility billing run – {m}', customers: 'Residents', cam: 'CAM', eb: 'Electricity', dg: 'DG', gst: 'GST', lpf: 'Late fee', total: 'Total', status: 'Status',
    release: 'Release valid invoices', releasedN: '{n} invoices released · {b} on billing block', fix: 'Correct reading', corrected: 'Reading corrected for {c} – block lifted', reading: 'Reading', prev: 'Previous', curr: 'Current', units: 'Units', meter: 'Meter', exempt: 'GST-exempt (≤ ₹7,500)', taxed: 'GST 18%',
  },
}
