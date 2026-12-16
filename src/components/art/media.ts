// Photography used by the shell and dashboards. All photos: Unsplash (free under the Unsplash License),
// bundled with the site so it works on any static host.
import skyline from '../../assets/photos/skyline-nyc-dusk.jpg'
import aerial from '../../assets/photos/aerial-chicago.jpg'
import tower from '../../assets/photos/tower-glass.jpg'
import apartments from '../../assets/photos/listing-apartments.jpg'
import glassTowers from '../../assets/photos/listing-glass-towers.jpg'
import nycTowers from '../../assets/photos/listing-nyc-towers.jpg'
import villaPool from '../../assets/photos/listing-villa-pool.jpg'
import modernHouse from '../../assets/photos/listing-modern-house.jpg'
import retail from '../../assets/photos/listing-retail.jpg'
import mSales from '../../assets/photos/module-sales.jpg'
import mBuild from '../../assets/photos/module-construction.jpg'
import mLease from '../../assets/photos/module-leasing.jpg'
import mFin from '../../assets/photos/module-finance.jpg'

export interface Photo { src: string; alt: string }
export const photos = {
  skyline: { src: skyline, alt: 'Manhattan skyline at dusk with the Empire State Building' },
  aerial: { src: aerial, alt: 'Aerial view of the Chicago skyline on Lake Michigan' },
  tower: { src: tower, alt: 'Glass skyscrapers seen from street level' },
} satisfies Record<string, Photo>
/** Listing thumbnails by tower / phase key (falls back by property kind). */
export const listingPhotos: Record<string, Photo> = {
  'CR-A': { src: apartments, alt: 'Residential apartment tower' },
  'CR-B': { src: glassTowers, alt: 'Glass residential towers' },
  'CR-C': { src: nycTowers, alt: 'Towers at sunset' },
  'AV-P1': { src: villaPool, alt: 'Modern villa with pool' },
  'AV-P2': { src: modernHouse, alt: 'Modern house at dusk' },
  GAL: { src: retail, alt: 'Retail street with storefronts' },
}
/** Large photos for the home page module cards, in module order. */
export const modulePhotos: Photo[] = [
  { src: mSales, alt: 'Glass residential towers' },
  { src: mBuild, alt: 'Skyscrapers under a clear sky' },
  { src: mLease, alt: 'Retail street with storefronts and billboards' },
  { src: mFin, alt: 'Modern villa with a pool' },
]
export const photoCredit = 'Photos: Unsplash'
