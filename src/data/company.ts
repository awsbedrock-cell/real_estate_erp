// Demo company shown when no real brand is configured (see config/brand.ts and .env.example).
export interface DemoCompany { name: string; mark: string; tagline: string; city: string; reraPromoter: string; cin: string; gstin: string; address: string }
export const demoCompany: DemoCompany = {
  name: 'Real Estate Corp',
  mark: 'R',
  tagline: 'Residences · Villas · Retail · Infrastructure',
  city: '—',
  reraPromoter: 'sample',
  cin: 'sample',
  gstin: '09AAAAA0000A1Z5 (sample)',
  address: 'Registered office — set in src/data/company.ts',
}
