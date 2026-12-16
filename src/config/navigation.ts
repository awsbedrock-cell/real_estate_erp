// Navigation structure: module order, workbench registry (route + module + BPML area) and dashboard tiles.
export const MODULE_ORDER = ['CRM', 'SD', 'CLM', 'PS', 'QM', 'MM', 'PM', 'FI'] as const
export const MODULE_ICON: Record<string, string> = { CRM: 'crm', SD: 'coin', CLM: 'store', PS: 'tower', QM: 'qm', MM: 'mm', PM: 'pm', FI: 'fi', ADM: 'adm' }

export interface Workbench { key: string; module: string; area: string }
export const WORKBENCHES: Workbench[] = [
  { key: 'overview', module: 'HOME', area: 'Portfolio, collections and alerts' },
  { key: 'approvals', module: 'HOME', area: 'Cross-module workflow' },
  { key: 'walker', module: 'GOV', area: 'Real estate cycle – 13 stages' },
  { key: 'kpi', module: 'GOV', area: 'Management KPIs' },
  { key: 'docs', module: 'GOV', area: 'Audit trail' },
  { key: 'coverage', module: 'GOV', area: 'Traceability' },
  { key: 'rules', module: 'GOV', area: 'Rules' },
  { key: 'rbac', module: 'GOV', area: 'RBAC' },
  { key: 'gaps', module: 'GOV', area: 'Custom developments' },
  { key: 'upload', module: 'GOV', area: 'Conversion' },
  { key: 'print', module: 'GOV', area: 'Forms' },
  { key: 'leads', module: 'CRM', area: 'CR01 - Pre Sales' },
  { key: 'inventory', module: 'SD', area: 'SD01 - Unit Sales' },
  { key: 'booking', module: 'SD', area: 'SD01 - Unit Sales' },
  { key: 'demand', module: 'SD', area: 'SD01 - Unit Sales' },
  { key: 'collect', module: 'SD', area: 'FI03 - Account Receivable' },
  { key: 'changes', module: 'SD', area: 'SD01 - Unit Sales' },
  { key: 'possession', module: 'SD', area: 'CR02 - Customer Feedback' },
  { key: 'facility', module: 'SD', area: 'SD04 - Facility Management' },
  { key: 'leasing', module: 'CLM', area: 'CM02 - Contract Creation' },
  { key: 'projects', module: 'PS', area: 'PS04 - Project Reports' },
  { key: 'infra', module: 'PS', area: 'PS03 - Infra Project Execution' },
  { key: 'quality', module: 'QM', area: 'QM02 - Construction Activity Quality' },
  { key: 'p2p', module: 'MM', area: 'MM02 - Procurement' },
  { key: 'maint', module: 'PM', area: 'PM02 - Maintenance Execution' },
  { key: 'land', module: 'FI', area: 'FI12 - Land Acquiring' },
  { key: 'payrun', module: 'FI', area: 'FI02 - Account Payable' },
  { key: 'tax', module: 'FI', area: 'FI07 - Taxation' },
  { key: 'revrec', module: 'FI', area: 'FI11 - Revenue Recognition' },
  { key: 'fin', module: 'FI', area: 'FI10 - Report' },
]
export const GOV_MENU = ['kpi', 'walker', 'coverage', 'rules', 'rbac', 'gaps', 'upload', 'print', 'docs']
export const wbPath = (k: string) => (k === 'home' ? '/dashboard' : `/w/${k}`)
export const entityPath = (k: string) => `/e/${k}`
/** Screen target from the traceability map ('h-x' = workbench, otherwise entity key). */
export const screenPath = (t: string) => (t.startsWith('h-') ? wbPath(t.slice(2)) : entityPath(t))
export const DASHBOARD_TILES: { to: string; icon: string; label: string }[] = [
  { to: '/w/overview', icon: 'kpi', label: 'overview' }, { to: '/w/leads', icon: 'crm', label: 'leads' }, { to: '/w/inventory', icon: 'grid', label: 'inventory' }, { to: '/w/booking', icon: 'spark', label: 'booking' }, { to: '/w/collect', icon: 'coin', label: 'collections' },
  { to: '/w/possession', icon: 'key', label: 'possession' }, { to: '/w/leasing', icon: 'store', label: 'leasing' }, { to: '/w/projects', icon: 'tower', label: 'projects' }, { to: '/w/quality', icon: 'hat', label: 'quality' }, { to: '/w/p2p', icon: 'mm', label: 'procurement' },
  { to: '/w/land', icon: 'land', label: 'land' }, { to: '/w/fin', icon: 'fi', label: 'finance' }, { to: '/w/approvals', icon: 'apr', label: 'approvals' }, { to: '/w/walker', icon: 'walk', label: 'walker' }, { to: '/docs', icon: 'doc', label: 'docs' },
]
