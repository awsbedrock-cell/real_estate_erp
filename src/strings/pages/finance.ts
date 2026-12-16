// Copy for land, payment run, tax desk, revenue recognition and financials.
export const financeText = {
  land: {
    parcels: 'Land parcels', deal: 'Deal value', advance: 'Advance paid', area: 'Area (bigha)', village: 'Village', khasra: 'Khasra', legal: 'Legal', owner: 'Owner check', treatment: 'Treatment', status: 'Status',
    owners: 'Owners as per DDR', ownerName: 'Owner', share: 'Share %', pan: 'PAN', aadhaar: 'Aadhaar name', bankName: 'Bank account name', match: 'Match',
    legalApprove: 'Legal: approve DDR', sendBack: 'Legal: send back', verify: 'Finance: verify owners', pay: 'Pay advance', payAmt: 'Advance ₹', paid: 'Advance {amt} paid on {land} – posted to {gl}', deed: 'Upload sale deed', deedDone: 'Deed registered for {land}', fixName: 'Correct bank name', fixed: 'Owner record corrected', glStock: 'land GL 130100 (stock in trade)', glAsset: 'asset class Land (capitalised)', pick: 'Pick a parcel',
  },
  pay: {
    open: 'Open payables', msme: 'MSME due ≤ 7 days', blocked: 'Blocked', proposal: 'Payment proposal', cap: 'Cash available ₹', propose: 'Propose run', proposed: 'Run {id} proposed: {n} invoices, {amt} – sent for approval', include: 'Pay', vendor: 'Vendor', inv: 'Invoice', due: 'Due', days: 'MSME days left', net: 'Net payable', why: 'Excluded because', priority: 'Priority',
    runs: 'Payment runs', run: 'Run', amount: 'Amount', maker: 'Maker', checker: 'Checker', utr: 'UTRs', status: 'Status', p1: 'MSME ≤ 7 days', p2: 'Overdue', p3: 'Due this week', p4: 'Later',
  },
  tax: {
    tabs: { tds: 'TDS 194IA vs 26AS', gst: 'GST code check', q: 'TDS 194Q' },
    books: 'Books TDS', as26: '26AS / 16B', diff: 'Difference', form: 'Form 16B', status: 'Status', remind: 'Request Form 16B', reminded: 'Reminder sent to {c} for TDS {amt}', matched: 'Matched', short: 'Short / missing',
    doc: 'Document', custState: 'Customer state', expected: 'Expected', used: 'Used', result: 'Result', test: 'Test a code', testState: 'Customer state', testCode: 'Code used', run: 'Check',
    vendor: 'Vendor', ytd: 'Purchases YTD', applies: '194Q applies', rate: 'TDS rate',
  },
  rev: {
    tower: 'Tower / phase', method: 'Method', est: 'Estimated cost', incurred: 'Cost incurred', poc: 'POC', sold: 'Sold value (agreements)', eligible: 'Eligible value', toDate: 'Revenue to date', earlier: 'Booked earlier', period: 'This period', status: 'Status',
    simulate: 'Simulate', post: 'Post revenue', posted: 'Revenue {amt} posted for {n} towers', excluded: '{n} units excluded (less than 10% realised)', note: 'ICAI guidance: revenue starts after 25% of construction cost is incurred and 10% of each unit’s value is realised.',
  },
  fin: { pl: 'Profit and loss (Schedule III)', line: 'Line', month: 'Current month', ytd: 'Year to date', banks: 'Bank and escrow balances', account: 'Account', type: 'Type', balance: 'Balance', close: 'Month-end close', task: 'Task', owner: 'Owner', closePeriod: 'Close period {p}', closed: 'Period {p} closed', markDone: 'Mark done', escrow: 'RERA escrow (70%)', escrowHint: 'from customer collections', net: 'Net profit' },
}
