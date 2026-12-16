// Copy for leasing, projects, infra billing, construction quality, procure to pay and maintenance.
export const buildText = {
  lease: {
    occupancy: 'Occupancy', leasable: 'Leasable area', rentRoll: 'Monthly rent roll', overdue: 'Overdue rent', units: 'Rental units', tenant: 'Tenant', unit: 'Unit', area: 'Area sq.ft.', model: 'Rent model', mg: 'MG ₹/sq.ft.', share: 'Share %', rent: 'Rent', end: 'Expiry', status: 'Status',
    tabs: { roll: 'Rent roll', turnover: 'Turnover rent (Nov sales)', billing: 'December billing', events: 'Notices and renewals', vacancy: 'Stacking plan' },
    sales: 'Gross sales', mgRent: 'MG rent', shareAmt: 'Revenue share', payable: 'Turnover rent payable', pull: 'Pull POS sales', pulled: 'POS sales pulled for {n} leases', missing: 'Sales missing',
    bill: 'Run periodic posting', billed: '{n} rent invoices posted · {w} with MG only (sales missing)', inv: 'Invoice', cam: 'CAM', elec: 'Electricity', gst: 'GST', total: 'Total', due: 'Due', paid: 'Paid', interest: 'Delayed interest',
    notice: 'Give notice', noticeDone: 'Notice {no} recorded for {lc}', renew: 'Renew 9 years', renewed: '{lc} renewed', handover: 'Hand over for fit-out', handed: '{u} handed over for fit-out', deposit: 'Deposit', vacant: 'Vacant', floor: 'Floor', lockIn: 'Within lock-in',
  },
  proj: {
    budget: 'Budget', committed: 'Committed', actual: 'Actual', advance: 'Advance paid', available: 'Available', costSqft: 'Cost / sq.ft. (saleable)', wbs: 'WBS', desc: 'Description', used: 'Used',
    schedule: 'Construction schedule', activity: 'Activity', planned: 'Planned finish', actualF: 'Actual', progress: 'Progress', status: 'Status', commit: 'Test commitment ₹', check: 'Check availability',
    supp: 'Budget supplements', request: 'Request', reason: 'Reason', amount: 'Amount', approve: 'Approve', approved: 'Supplement {id} approved – budget of {wbs} raised by {amt}', builtUp: 'Built-up', saleable: 'Saleable', est: 'Estimated cost',
  },
  infra: {
    contract: 'Contract value', certified: 'Certified to date', retention: 'Retention held', advance: 'Advance recovered', boq: 'Contract BOQ', item: 'Item', unit: 'Unit', qty: 'Contract qty', done: 'Executed', rate: 'Rate', pct: 'Done %', version: 'Version',
    bills: 'RA bills', bill: 'RA bill', submitted: 'Submitted', gst: 'GST', net: 'Net receivable', status: 'Status', certify: 'Certify', certValue: 'Certified ₹', certifiedOk: '{ra} certified – invoice raised with deductions', abstract: 'Payment abstract', newBill: 'Raise RA bill from executed qty', newDone: 'RA bill {ra} submitted for {amt}',
    eq: 'Equipment', availability: 'Equipment availability',
  },
  qual: {
    tabs: { activity: 'Activity checklists', material: 'Material approval', rfi: 'RFI and DPR' },
    checklist: 'Checklist', rfi: 'RFI', activity: 'Activity', points: 'Points', ok: 'OK', notOk: 'Not OK', na: 'NA', photos: 'Photos', rev: 'Rev.', status: 'Status', open: 'Open checklist',
    point: 'Point', result: 'Result', photo: 'Photo', addPhoto: 'Attach', submit: 'Submit to QC head', approve: 'Approve (QC head)', reject: 'Reject', submitted: '{c} submitted', approved: '{c} approved – activity complete, billing milestone {m} achieved', rejected: '{c} rejected – revision {r} opened',
    pointsList: ['Shuttering level and plumb', 'Cover blocks placed', 'Reinforcement as per BBS', 'Lap length and staggering', 'Chairs and spacers', 'Electrical conduits fixed', 'Plumbing sleeves', 'Slab level marks', 'Concrete grade slip (M40)', 'Cube samples taken', 'Vibrator and standby', 'Curing arrangement', 'Safety nets and railing', 'Pour sequence approved', 'Construction joints', 'Formwork props spacing', 'De-shuttering schedule', 'Housekeeping'],
    lot: 'Lot', material: 'Material', category: 'Category', lab: 'Lab result', dept: 'Dept QC', head: 'QC head', decision: 'Usage decision', hours: 'Pending h', remark: 'Deviation remark', decide: 'Decide', step: 'Approval step', deptStep: 'Department QC', headStep: 'QC head', decided: '{lot}: {d}',
    dpr: 'Daily progress (last 3 days)', qtyFormula: 'No × L × B × H', date: 'Date', qty: 'Qty', manpower: 'Manpower', remarks: 'Remarks',
  },
  p2p: {
    tabs: { pr: 'Requisitions', po: 'Orders', gate: 'Gate and GRN', inv: 'Invoices (3-way)' },
    pr: 'PR', project: 'Project', material: 'Material', qty: 'Qty', value: 'Value', approver: 'Approver', status: 'Status', convert: 'Create PO', converted: 'PO {po} created from {pr}',
    po: 'PO', vendor: 'Vendor', type: 'Type', level: 'Release level', release: 'Release', released: '{po} released and e-mailed to vendor', lineProject: 'Line 2 project',
    gate: 'Gate entry', vehicle: 'Vehicle', challan: 'Challan', logTruck: 'Log truck at gate', logged: 'Gate entry {ge} for {po}', grn: 'Post GRN to quality', grnDone: 'GRN {grn} posted to quality stock · inspection lot {lot}', posting: 'Posting date',
    inv: 'Invoice', invPrice: 'Invoice rate', poPrice: 'PO rate', gst: 'GST code', check: 'Match', post: 'Post', posted: '{doc} posted', supplyState: 'Supplier state', same: 'Same state (UP)', other: 'Other state', unreg: 'Unregistered',
  },
  maint: { eq: 'Equipment', status: 'Status', notifs: 'Open notifications', notif: 'Notification', type: 'Type', damage: 'Damage', downtime: 'Downtime h', order: 'Create order', ordered: 'Order {mo} released for {eq}', close: 'Complete and settle', closed: '{mo} settled to {to}', orders: 'Maintenance orders', planned: 'Planned', actual: 'Actual', settle: 'Settle to', mttr: 'MTTR', mtbf: 'MTBF', avail: 'Availability', report: 'Report breakdown', make: 'Make', hours: 'Hour meter', reported: 'Breakdown {no} reported for {eq}' },
}
