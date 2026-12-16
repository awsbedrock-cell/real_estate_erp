// Copy for the public home page and the sign-in page.
export const landingText = {
  home: {
    nav: { platform: 'Platform', modules: 'Modules', compliance: 'Compliance', signIn: 'Sign in' },
    kicker: 'Real estate ERP',
    title: 'Every tower, booking and rupee — in one calm place.',
    sub: 'From land due diligence to possession and mall leasing: inventory, cost sheets, milestone demands, collections, RERA escrow, construction quality and revenue recognition, built on your BPML.',
    cta: 'Continue with Google', explore: 'See the modules',
    stats: [['485', 'BPML activities mapped'], ['30', 'Live workbenches'], ['81', 'Business rules enforced'], ['13', 'Stages of the real estate cycle']],
    modulesTitle: 'Built around how a developer actually works',
    modules: [
      ['Sales and collections', 'Lead desk with 15-minute SLA, tower-by-floor inventory, cost sheet from the price master, milestone demands and collections with interest and dunning.'],
      ['Construction', 'WBS budgets with availability control, RFI and photo checklists, QC approval that releases the next demand, contractor RA bills with retention.'],
      ['Leasing and facility', 'Rent roll with minimum guarantee and revenue share from tenant sales, escalations, deposits, CAM and utility billing with meter checks.'],
      ['Finance and land', 'Land DDR with owner checks before any advance, MSME-first payment runs, TDS 194IA reconciliation and POC revenue recognition.'],
    ],
    complianceTitle: 'Compliance is a rule, not a reminder',
    compliance: [['RERA s.13', 'No more than 10% collected before the agreement for sale.'], ['70% escrow', 'Every receipt split to the project escrow the same day.'], ['TDS 194IA', 'Buyer TDS recorded on each receipt and matched with 26AS.'], ['Maker ≠ checker', 'Whoever raises a payment, waiver or discount cannot approve it.']],
    closing: 'Walk the full cycle on sample data — sign in and start at the dashboard.',
    footer: '© {year} {co}. Prototype on sample data — built from the consolidated real estate BPML.',
  },
  login: {
    welcome: 'Welcome back', sub: 'Sign in to open your portfolio dashboard.', google: 'Continue with Google', demoNote: 'Demo mode: signs you in as a sample user. Set VITE_GOOGLE_CLIENT_ID to use real Google sign-in.',
    or: 'or', name: 'Name', email: 'Work e-mail', demoBtn: 'Continue as this user', back: 'Back to home', terms: 'By continuing you agree to use sample data only.', quote: 'Project 1101 · Tower A reached its 15th slab this month.', signedIn: 'Signed in as {name}',
    demoName: 'Demo User', demoEmail: 'demo@realestate.example',
    password: 'Password', signInFailed: 'Sign-in failed — check e-mail and password',
  },
  signOut: 'Sign out',
}
