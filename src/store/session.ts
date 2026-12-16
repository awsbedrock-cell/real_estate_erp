// Session store: role, plant, brand override, audit log, fired rules, toasts, number ranges.
import { useSyncExternalStore } from 'react'
import { brand } from '../config/brand'
import { persist } from '../lib/persist'
import { auth, type AuthUser } from '../lib/auth'
import { DEMO, ROLE } from '../data/codes'

export interface LogEntry { ts: string; user: string; action: string; obj: string; detail: string }
export interface DocEntry { type: string; no: string; ref: string; detail: string; m: string; ts: string }
export interface FiredRule { id: string; ok: boolean | 'warn'; msg: string; title: string; ts: string }
export interface Toast { id: number; msg: string; tone: 'ok' | 'warn' | 'bad' }

/** Names used by earlier builds of this demo; a browser that saved one falls back to the current brand. */
const RETIRED_NAMES = ['Aurum Estates', 'Shalimar Corp']
function storedCompany() { const v = persist.get('company'); return v && !RETIRED_NAMES.includes(v) ? v : brand.name }

export const session = {
  role: ROLE.Superadmin as string,
  plant: DEMO.AllPlants as string,
  company: storedCompany(),
  user: auth.current() as AuthUser | null,
  log: [] as LogEntry[],
  docs: [] as DocEntry[],
  fired: [] as FiredRule[],
  toasts: [] as Toast[],
  seq: {} as Record<string, number>,
  walk: {} as Record<string, number>,
  walkDocs: {} as Record<string, string>,
}

let version = 0
const subs = new Set<() => void>()
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const commit = () => { version++; subs.forEach(f => f()) }
/** Re-render on any store change (entity rows or session). */
export const useStore = () => useSyncExternalStore(subscribe, () => version)

const stamp = () => new Date().toLocaleTimeString('en-IN')
export function audit(action: string, obj: string, detail = '') { session.log.unshift({ ts: stamp(), user: session.role, action, obj, detail }) }
export function addDoc(type: string, no: string, ref: string, detail: string, m: string) { session.docs.unshift({ type, no, ref, detail, m, ts: stamp() }); audit('Created ' + type, no, detail) }
export function recordRule(id: string, ok: boolean | 'warn', msg: string, title: string) { session.fired.unshift({ id, ok, msg, title, ts: stamp() }) }
export function nextNo(prefix: string, start = 50000) { session.seq[prefix] = (session.seq[prefix] || start) + 1; return prefix + session.seq[prefix] }
let tid = 0
export function toast(msg: string, tone: Toast['tone'] = 'ok') {
  const t = { id: ++tid, msg, tone }; session.toasts.push(t); commit()
  setTimeout(() => { session.toasts = session.toasts.filter(x => x.id !== t.id); commit() }, tone === 'bad' ? 7000 : 4200)
}
export function setRole(r: string) { session.role = r; commit() }
export function setPlant(p: string) { session.plant = p; commit() }
export function setCompany(name: string) { session.company = name; persist.set('company', name); commit() }
export function signIn(u: AuthUser) { auth.save(u); session.user = u; if (u.role) session.role = u.role; audit('Signed in', u.email, u.provider); commit() }
export function signOut() { auth.clear(); session.user = null; commit() }
