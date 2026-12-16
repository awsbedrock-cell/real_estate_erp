// String layer — all user-facing copy. Import S and read S.<area>.<key>.
import { common } from './common'
import { pages } from './pages'
import { ruleText } from './rules'
import { tiles, wb } from './workbenches'
import { docTypes } from './docs'
export const S = { ...common, ...pages, wb, tiles, rules: ruleText, docType: docTypes }
