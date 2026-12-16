// Shell, navigation and entity-engine copy.
export const common = {
  modules: { HOME: 'Home', CRM: 'Pre-sales & CRM', SD: 'Sales & Collections', CLM: 'Leasing (RE-FX)', PS: 'Projects & Construction', QM: 'Construction Quality', MM: 'Procurement', PM: 'Plant & Equipment', FI: 'Finance & Accounts', ADM: 'Administration', GOV: 'Governance & Reports' } as Record<string, string>,
  nav: { dashboard: 'Dashboard', approvals: 'Approvals', governance: 'Governance & Reports', allPlants: 'All projects', allPlantsConsolidated: 'All projects – consolidated', search: 'Search (Ctrl+K)', help: 'Help and glossary', menu: 'Menu', changeClient: 'Change client name', role: 'Role', switchRole: 'Signed in · switch role', homeCrumb: 'Home · Portfolio', project: 'Project' },
  search: { short: 'Search units, bookings, rules…', placeholder: 'Search screens, BPML codes, documents…', hint: 'Type at least 2 letters.', screens: 'Screens', activities: 'BPML activities', documents: 'Documents', none: 'None', workbench: 'Workbench', table: 'Table' },
  client: { title: 'Client name', hint: 'Shown in the sidebar, prints and documents.', save: 'Save', cancel: 'Cancel' },
  help: { title: 'Help and glossary', searchWord: 'Search a word, e.g. RERA', noMatch: 'No match', tips: 'Tips', tip1: 'Press Ctrl+K to search any screen, BPML code, unit or document number.', tip2: 'Every list: click a row to see details, linked documents and the rules that apply.', tip3: 'Change Role at the top to see what each person is allowed to do.', tip4: 'All data is sample data; it resets when you reload the page.', legendOk: 'OK / done', legendWarn: 'Watch / waiting', legendBad: 'Blocked / action needed', close: 'Close' },
  entity: {
    records: '{n} records', more: 'More', ruleAudit: 'Rule audit ({n}/12 classes)', copyCsv: 'Copy as CSV', upload: 'Upload from Excel', add: '+ New', openWorkbench: 'Open workbench',
    filter: 'Filter rows…', all: 'All', prev: 'Prev', next: 'Next', rows: 'Rows {from}–{to} of {total}. Rows tinted amber have a passed due / validity date (time-based rule).', noRecords: 'No records', sigma: 'Σ {label}: ',
    noCreate: 'Your role has no create right for this entity', noChange: 'No change right for your role', copied: '{n} rows copied as CSV', clipboardBlocked: 'Clipboard blocked by browser',
    edit: 'Edit', setStatus: 'Set status…', del: 'Delete', copyAsNew: 'Copy as new', workbench: 'Workbench', close: 'Close',
    tabDetails: 'Details', tabFlow: 'Document flow', tabRules: 'Rules', tabLog: 'Change log', noLinks: 'No linked documents', via: 'via {field}',
    daysInStatus: '{n} days in current status', liveCheck: 'Live validation of this record:', allPass: 'all rules pass', issues: '{n} issue(s)',
    when: 'When', who: 'Who', what: 'What', created: 'Created', changed: 'Changed', na: 'n/a – {why}',
    newTitle: 'New · {title}', changeTitle: 'Change · {title}', save: 'Save', cancel: 'Cancel', formHint: 'Fields marked * are mandatory. Number is assigned automatically. Every field is checked against the entity spec and {n} rules on save.',
    errors: '{n} validation error(s) – fix highlighted fields.', saved: '{title} {id} saved', statusChanged: '{id}: {from} → {to}', makerChecker: 'Maker-checker: creator cannot approve own document', deleted: '{id} deleted', accountingDoc: 'Accounting document {doc} posted for {id}',
    auditTitle: '12-class rule audit · {title}', auditSummary: '{n} of 12 classes emitted ({pct}%).', auditTrans: 'Transactional entity – needs ≥ 80%:', pending: 'PENDING', complete: 'COMPLETE', auditMaster: 'Master / reference entity.', origins: 'BPML origins: {list}', emitted: 'emitted', notApplicable: 'n/a', noRule: 'No rule of this class – not applicable to this entity',
    referencedBy: 'Referenced by {entity}', required: ' *',
  },
} as const
