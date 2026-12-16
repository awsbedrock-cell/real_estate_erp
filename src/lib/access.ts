// RBAC: rights per entity and role, derived from the BPML role of each activity (data/traceability.ts).
import { rbac, roles } from '../data/traceability'
import { apmatrixRows } from '../data/apmatrix'
import { session } from '../store/session'
import { ROLE } from '../data/codes'

/** Process roles from the BPML plus approver roles from the approval matrix (CFO, MD …). */
const approvers = [...new Set(apmatrixRows.map(a => a.approverRole))].filter(r => !roles[r])
export const ROLE_LIST = [ROLE.Superadmin, ...Object.keys(roles).filter(r => r !== ROLE.System).sort((a, b) => roles[b].acts - roles[a].acts), ...approvers]
export function can(entity: string, perm: 'C' | 'U' | 'A' | 'P' | 'R') {
  if (session.role === ROLE.Superadmin) return true
  const r = rbac[entity]; if (!r) return perm === 'R'
  const s = r[session.role]; if (!s) return approvers.includes(session.role) ? perm === 'R' || perm === 'A' : false
  return s.includes(perm) || (perm === 'U' && s.includes('C'))
}
