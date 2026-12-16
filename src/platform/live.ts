// ===== live data plane — platform mount =====
// Injected into the real-estate-erp bundle by be/tools/import_realestate_erp.py.
// Active only when the host page sets window.ERP_LIVE={api,auth?,googleClientId?}.
// Hydrates ENTITIES[].rows + approvalRows + the session ledgers (log, docs,
// fired) from the platform REST API and mirrors every mutation back over
// REST — the bundle and the platform admin share one database. Without the
// flag the bundle stays a self-contained demo; nothing below executes.
import { ENTITIES, ENTITY_ORDER } from '../data'
import type { Row } from '../data/types'
import { approvalRows, setApprovalRows } from '../data/approval'
import { auth } from '../lib/auth'
import { commit, session, signOut } from '../store/session'

export interface LiveCfg { api?: string; auth?: boolean; googleClientId?: string }
const cfg = (globalThis as { ERP_LIVE?: LiveCfg }).ERP_LIVE
export const liveMode = !!cfg
const API = cfg?.api ? String(cfg.api).replace(/\/+$/, '') : (globalThis.location?.origin ?? '')

const FLUSH_MS = 200
let applying = false
const PROXIED = new WeakSet<object>()
const PID = new WeakMap<object, number>()
const dirty = new Map<string, { c: Set<Row>; u: Set<Row>; d: Set<number> }>()
const timers: Record<string, ReturnType<typeof setTimeout>> = {}

// Business fields that collide with the platform row id / link shape —
// renamed on the way out and back (same convention as the erp-proto mount).
const FMAP: Record<string, Record<string, string>> = {
  approval: { id: 'wf_no' },
  rulefired: { id: 'rule_id' },
}

// Non-ENTITIES homes for mirrored collections (business approval inbox +
// the three session ledgers). Reads/writes go through these arrays.
function home(key: string): Row[] | undefined {
  if (key === 'approval') return approvalRows as unknown as Row[]
  if (key === 'sesslog') return session.log as unknown as Row[]
  if (key === 'sessdoc') return session.docs as unknown as Row[]
  if (key === 'rulefired') return session.fired as unknown as Row[]
  return ENTITIES[key]?.rows
}

// ---------- transport ----------
function hdr(): Record<string, string> {
  const h: Record<string, string> = { 'Content-Type': 'application/json' }
  const t = auth.current()?.token
  if (t) h.Authorization = 'Bearer ' + t
  return h
}

async function req<T = unknown>(method: string, path: string, body?: unknown): Promise<T> {
  const r = await fetch(API + path, {
    method, headers: hdr(),
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (r.status === 401) {
    // session expired mid-work → back to the sign-in gate
    signOut()
    throw new Error(method + ' ' + path + ' -> 401 session expired')
  }
  if (!r.ok) {
    const t = await r.text()
    throw new Error(method + ' ' + path + ' -> ' + r.status + ' ' + t.slice(0, 160))
  }
  return (r.status === 204 ? null : await r.json()) as T
}

function fail(key: string, op: string, e: unknown) {
  console.warn('[live]', key, op, e)
}

// ---------- dirty queue ----------
function bucket(key: string) {
  let b = dirty.get(key)
  if (!b) { b = { c: new Set(), u: new Set(), d: new Set() }; dirty.set(key, b) }
  return b
}
function queue(key: string, op: 'c' | 'u' | 'd', row: Row | number) {
  const b = bucket(key)
  if (op === 'c') b.c.add(row as Row)
  else if (op === 'u') { if (!b.c.has(row as Row)) b.u.add(row as Row) }
  else { b.u.delete(row as Row); if (!b.c.delete(row as Row)) b.d.add(row as number) }
  clearTimeout(timers[key])
  timers[key] = setTimeout(() => { void flush(key) }, FLUSH_MS)
}
function unqueue(key: string, row: Row) {
  const b = dirty.get(key); if (b) { b.c.delete(row); b.u.delete(row) }
}

// ---------- field maps ----------
function mapIn(key: string, o: Row): { row: Row; pid: number | undefined } {
  const m = FMAP[key]
  if (!m) {
    const pid = o.id as number | undefined
    const r = { ...o }; delete r.id
    return { row: r, pid }
  }
  const inv: Record<string, string> = {}
  for (const k in m) inv[m[k]] = k
  const r: Row = {}
  for (const k in o) {
    if (k === 'id') continue
    r[inv[k] || k] = o[k]
  }
  return { row: r, pid: o.id as number | undefined }
}
function stripFor(key: string, row: Row): Row {
  const m = FMAP[key]; const o: Row = {}
  for (const k in row) {
    if (k === 'created_at' || k === 'updated_at') continue
    if (m?.[k]) { o[m[k]] = row[k]; continue }
    if (k === 'id' || k[0] === '_') continue
    o[k] = row[k]
  }
  return o
}

async function flush(key: string) {
  const b = dirty.get(key); if (!b) return
  dirty.delete(key)
  for (const row of Array.from(b.c)) {
    try {
      const res = await req<{ id?: number }>('POST', '/api/' + key, stripFor(key, row))
      if (res && res.id != null) {
        PID.set(row, res.id); hideId(row, res.id)
        // deleted locally while the POST was in flight
        const arr = home(key) ?? []
        if (arr.indexOf(row) < 0) await req('DELETE', '/api/' + key + '/' + res.id).catch(() => undefined)
      }
    } catch (e) { fail(key, 'create', e) }
  }
  for (const row of Array.from(b.u)) {
    const id = PID.get(row); if (id == null) continue
    try { await req('PUT', '/api/' + key + '/' + id, stripFor(key, row)) }
    catch (e) { fail(key, 'update', e) }
  }
  for (const id of Array.from(b.d)) {
    try { await req('DELETE', '/api/' + key + '/' + id) }
    catch (e) { fail(key, 'delete', e) }
  }
}

// ---------- proxies ----------
function hideId(row: Row, id: number) {
  // platform row id lives on the row but hidden from Object.values/JSON/
  // search so the bundle's generic engine never sees it as business data.
  if (Object.prototype.hasOwnProperty.call(row, 'id') &&
      Object.getOwnPropertyDescriptor(row, 'id')?.enumerable) return
  try {
    Object.defineProperty(row, 'id', { value: id, enumerable: false, writable: true, configurable: true })
  } catch { /* non-extensible row */ }
}
function proxifyRow<T extends Row>(key: string, row: T): T {
  if (!row || typeof row !== 'object' || PROXIED.has(row)) return row
  const p = new Proxy(row, {
    set(t, prop, v) {
      const old = (t as Row)[prop as string]
      ;(t as Row)[prop as string] = v
      if (!applying && prop !== 'id' && old !== v) queue(key, 'u', p as Row)
      return true
    },
  })
  PROXIED.add(p)
  return p
}
function proxifyArr(key: string, arr: Row[]): Row[] {
  if (!Array.isArray(arr) || PROXIED.has(arr)) return arr
  const p = new Proxy(arr, {
    get(t, prop) {
      if (prop === 'unshift' || prop === 'push') {
        return function (...xs: Row[]) {
          const ps = xs.map(x => proxifyRow(key, x))
          const ret = (Array.prototype[prop] as (...a: Row[]) => number).apply(t, ps)
          if (!applying) ps.forEach(x => queue(key, 'c', x))
          return ret
        }
      }
      if (prop === 'splice') {
        return function (start: number, del: number, ...ins: Row[]) {
          const ps = ins.map(x => proxifyRow(key, x))
          const removed = Array.prototype.splice.apply(t, [start, del, ...ps])
          if (!applying) {
            removed.forEach((r: Row) => {
              const id = PID.get(r)
              if (id != null) queue(key, 'd', id); else unqueue(key, r)
            })
            ps.forEach(x => queue(key, 'c', x))
          }
          return removed
        }
      }
      if (prop === 'shift' || prop === 'pop') {
        return function () {
          const r = (Array.prototype[prop] as () => Row | undefined).call(t)
          if (!applying && r) { const id = PID.get(r); if (id != null) queue(key, 'd', id); else unqueue(key, r) }
          return r
        }
      }
      return Reflect.get(t, prop)
    },
    set(t, prop, v) {
      if (typeof prop === 'string' && /^\d+$/.test(prop)) {
        const old = t[Number(prop)] as Row | undefined
        const np = proxifyRow(key, v as Row)
        if (!applying && old && old !== np) {
          const id = PID.get(old)
          if (id != null) { PID.set(np, id); hideId(np, id); queue(key, 'u', np) }
          else if (!PID.has(np)) queue(key, 'u', np)
        }
        Reflect.set(t, prop, np)
        return true
      }
      if (prop === 'length' && !applying && typeof v === 'number' && v < t.length) {
        t.slice(v).forEach(r => {
          const id = PID.get(r); if (id != null) queue(key, 'd', id); else unqueue(key, r)
        })
      }
      return Reflect.set(t, prop, v)
    },
  })
  PROXIED.add(p)
  return p
}

// ---------- hydrate ----------
interface ListResp { items?: Row[] }
async function fetchRows(key: string): Promise<Row[]> {
  const res = await req<ListResp>('GET', '/api/' + key + '?size=5000')
  return res?.items ?? []
}
function adoptInto(key: string, items: Row[]) {
  const prev = applying; applying = true
  try {
    const mapped = items.map(o => {
      const { row, pid } = mapIn(key, o)
      const p = proxifyRow(key, row)
      if (pid != null) { PID.set(p, pid); hideId(row, pid) }
      return p
    })
    const arr = home(key)
    if (arr) arr.splice(0, arr.length, ...mapped)
  } finally { applying = prev }
}
async function hydrate(key: string) {
  const items = await fetchRows(key)
  if (items.length) { adoptInto(key, items); return }
  const local = home(key) ?? []
  if (!local.length) return
  // server empty — publish the bundle's seeded rows once so the admin
  // surface sees the same data the site renders
  for (const row of local) {
    try {
      const res = await req<{ id?: number }>('POST', '/api/' + key, stripFor(key, row))
      if (res && res.id != null) { PID.set(row, res.id); hideId(row, res.id) }
    } catch (e) { fail(key, 'seed', e) }
  }
}

const KEYS = [...ENTITY_ORDER, 'approval', 'sesslog', 'sessdoc', 'rulefired']
let wired = false
function wire() {
  if (wired || !liveMode) return
  wired = true
  for (const k of ENTITY_ORDER) {
    const d = ENTITIES[k]; if (!d) continue
    d.rows = proxifyArr(k, d.rows.map(r => proxifyRow(k, r)))
  }
  // approvalRows is a `let` export — rebind through the module setter so
  // every importer sees the proxied array (live binding).
  setApprovalRows(proxifyArr('approval',
    approvalRows.map(r => proxifyRow('approval', r as unknown as Row))) as unknown as typeof approvalRows)
  session.log = proxifyArr('sesslog', session.log.map(r => proxifyRow('sesslog', r as unknown as Row))) as unknown as typeof session.log
  session.docs = proxifyArr('sessdoc', session.docs.map(r => proxifyRow('sessdoc', r as unknown as Row))) as unknown as typeof session.docs
  session.fired = proxifyArr('rulefired', session.fired.map(r => proxifyRow('rulefired', r as unknown as Row))) as unknown as typeof session.fired
}

/** Hydrate every mirrored collection from the platform when signed in.
 *  Safe to call repeatedly — only signed-in sessions touch the API. */
export async function hydrateLive(): Promise<void> {
  if (!liveMode) return
  wire()
  if (!session.user?.token) return
  for (const key of KEYS) {
    try { await hydrate(key) } catch (e) { fail(key, 'hydrate', e) }
  }
  commit()
}

wire()
