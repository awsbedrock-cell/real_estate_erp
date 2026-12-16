// ONE place for branding. Set VITE_BRAND_* in .env to re-brand; otherwise the demo company from the data layer is shown.
import { demoCompany } from '../data/company'

const env = import.meta.env
export const brand = {
  name: (env.VITE_BRAND_NAME as string | undefined) || demoCompany.name,
  mark: (env.VITE_BRAND_MARK as string | undefined) || demoCompany.mark,
  product: 'Real Estate ERP',
}
