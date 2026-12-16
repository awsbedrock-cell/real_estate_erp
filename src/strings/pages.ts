// Page copy, one module per area.
import { homeText } from './pages/home'
import { govText } from './pages/gov'
import { salesText } from './pages/sales'
import { buildText } from './pages/build'
import { financeText } from './pages/finance'
export const pages = { ...homeText, ...salesText, ...buildText, ...financeText, gov: govText }
