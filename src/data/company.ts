// Demo company shown when no real brand is configured (see config/brand.ts and .env.example).
export interface DemoCompany { name: string; mark: string; tagline: string; city: string; reraPromoter: string; cin: string; gstin: string; address: string }
export const demoCompany: DemoCompany = {
  name: 'Aurum Estates Pvt Ltd',
  mark: 'A',
  tagline: 'Residences · Villas · Retail · Infrastructure',
  city: 'Lucknow',
  reraPromoter: 'UPRERAPRM4521',
  cin: 'U70109UP2008PTC035512',
  gstin: '09AABCA4521K1Z3',
  address: 'Aurum House, Vibhuti Khand, Gomti Nagar, Lucknow 226010',
}
