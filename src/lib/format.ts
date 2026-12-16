// Formatting and date helpers (pure functions). "Today" comes from the demo calendar in the data layer.
import { demoCalendar } from '../data/demo'

const INR = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })
const NUM = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
export const money = (n: unknown) => '₹' + INR.format(Number(n) || 0)
export const num = (n: unknown) => NUM.format(Number(n) || 0)
/** ₹ in lakh, or in crore from ₹1 Cr up – the way real estate figures are read in India. */
export const lakh = (n: unknown) => { const v = Number(n) || 0; return Math.abs(v) >= 1e7 ? '₹' + NUM.format(Math.round(v / 1e5) / 100) + ' Cr' : '₹' + NUM.format(Math.round(v / 1000) / 100) + ' L' }
export const pd = (s: string) => { const [a, b, c] = String(s).split('-').map(Number); return new Date(a, b - 1, c) }
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const today = () => demoCalendar.today
export const addDays = (s: string, n: number) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d) }
export const daysBetween = (a: string, b: string) => Math.round((pd(b).getTime() - pd(a).getTime()) / 864e5)
export const dd = (s: unknown) => { if (!s) return ''; const d = pd(String(s)); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}` }
export const ddShort = (s: string) => dd(s).slice(0, 5)
export const sum = <T,>(a: T[], f: (x: T) => number) => a.reduce((s, x) => s + (Number(f(x)) || 0), 0)
export const groupBy = <T,>(a: T[], f: (x: T) => string) => a.reduce<Record<string, T[]>>((m, x) => { (m[f(x)] ??= []).push(x); return m }, {})
export const nowTime = () => new Date().toTimeString().slice(0, 5)
export const fill = (t: string, v: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''))
let seed = 20261214
/** Deterministic pseudo-random numbers so demo actions are repeatable. */
export const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
export const ri = (a: number, b: number) => Math.floor(a + rnd() * (b - a + 1))
export const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)]
/** Whole crore for headline tiles: ₹697 Cr. */
export const crore = (n: unknown) => '₹' + NUM.format(Math.round((Number(n) || 0) / 1e6) / 10) + ' Cr'
