// Model core: seeded random, dates, the table DSL and the generic row generator.
// Fixed demo date so every build produces identical data.
let seed = 20261216
export const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
export const ri = (a, b) => Math.floor(a + rnd() * (b - a + 1))
export const pick = a => a[Math.floor(rnd() * a.length)]
export const wpick = a => { const r = rnd(); return a[r < .55 ? 0 : r < .75 ? Math.min(1, a.length - 1) : Math.floor(rnd() * a.length)] }
export const TODAY_ISO = '2026-12-16'
export const TODAY = new Date(2026, 11, 16)
export const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const dago = n => iso(addD(TODAY, -n))
export const dfwd = n => iso(addD(TODAY, n))
export const days = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5)
export const r2 = n => Math.round(n * 100) / 100
export const r0 = n => Math.round(n)

export const MODS = { HOME: 'Home', CRM: 'Pre-sales & CRM', SD: 'Sales & Collections', CLM: 'Leasing (RE-FX)', PS: 'Projects & Construction', MM: 'Procurement', QM: 'Construction Quality', PM: 'Plant & Equipment', FI: 'Finance & Accounts', ADM: 'Administration' }
export const TABLES = {}, DB = {}, ORDER = []
export const PEOPLE = ['R. Malhotra', 'A. Kapoor', 'S. Srivastava', 'P. Iyer', 'N. Agarwal', 'K. Rastogi', 'M. Tandon', 'V. Mehrotra', 'D. Chauhan', 'H. Saxena', 'T. Khanna', 'J. Bajpai']
const AUDIT = [['Created by', 'person'], ['Created on', 'date:-150:-1'], ['Changed on', 'date:-30:0']]

/** T(module, key, title, BPML L2, 'Label*|type:arg;…', count, {rows}) — * = mandatory. */
export function T(m, key, title, l2, spec, n = 20, opts = {}) {
  const fields = spec.split(';').map(s => {
    const [l, rest = 'txt'] = s.split('|'); const ix = rest.indexOf(':'); const t = ix < 0 ? rest : rest.slice(0, ix), a = ix < 0 ? '' : rest.slice(ix + 1)
    const req = l.endsWith('*'); const lab = req ? l.slice(0, -1) : l
    return { l: lab, t, a, req, k: lab.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') }
  })
  TABLES[key] = { m, key, title, l2, fields, n, ...opts }; ORDER.push(key)
}
const nv = (x, d) => (x === undefined || x === '' || isNaN(+x) ? d : +x)
export function genVal(f, i, rec) {
  const [a, b, c] = f.a.split(':')
  switch (f.t) {
    case 'id': return (a || 'DOC') + String((+b || 1000) + i + 1)
    case 'ref': { const r = DB[a]; if (!r || !r.length) return ''; return r[Math.floor(rnd() * r.length)][TABLES[a].fields[0].k] }
    case 'pick': case 'txt': return f.a ? pick(f.a.split(',')) : pick(['Standard', 'General', 'Regular'])
    case 'st': return wpick(f.a.split(','))
    case 'date': return dago(-ri(nv(a, -60), nv(b, 30)))
    case 'money': return Math.round(nv(a, 1000) + rnd() * (nv(b, 100000) - nv(a, 1000)))
    case 'qty': return ri(nv(a, 10), nv(b, 5000))
    case 'num': { const v = nv(a, 0) + rnd() * (nv(b, 100) - nv(a, 0)); return +(v.toFixed(nv(c, 0))) }
    case 'pct': return +(nv(a, 0) + rnd() * (nv(b, 100) - nv(a, 0))).toFixed(1)
    case 'bool': return rnd() < (+a || .5) ? 'Yes' : 'No'
    case 'person': return pick(PEOPLE)
    case 'gstin': { const pan = 'AAB' + 'CFHPT'[ri(0, 4)] + 'K' + String(ri(1000, 9999)) + 'L'; return pick(['09', '07', '27', '06']) + pan + '1Z' + ri(1, 9) }
    case 'pan': return 'AAB' + 'CFHPT'[ri(0, 4)] + 'K' + String(ri(1000, 9999)) + 'L'
    case 'phone': return '+91 9' + ri(100000000, 999999999)
    case 'email': return (rec && rec.name ? String(rec.name).split(' ')[0].toLowerCase().replace(/[^a-z]/g, '') : 'contact') + '@example.in'
    case 'doc': return (a || 'DOC') + ri(10000, 99999)
    case 'plant': return pick(['1101', '1102'])
    case 'time': return `${String(ri(8, 20)).padStart(2, '0')}:${pick(['00', '15', '30', '45'])}`
    default: return f.a ? pick(f.a.split(',')) : ''
  }
}
export function addAudit() {
  for (const key of ORDER) { const t = TABLES[key]; t.fields.push(...AUDIT.filter(x => !t.fields.some(f => f.l === x[0])).map(([l, s]) => { const [tt, ...r] = s.split(':'); return { l, t: tt, a: r.join(':'), k: l.toLowerCase().replace(/ /g, '_'), aud: 1 } })) }
}
/** Build a full row for a table: given values win, the rest generated. */
export function mk(key, o) { const t = TABLES[key]; const r = {}; t.fields.forEach((f, i) => { r[f.k] = o[f.k] !== undefined ? o[f.k] : genVal(f, i, r) }); return r }
export function seedRest(only) {
  for (const key of ORDER) {
    const t = TABLES[key]; if (DB[key]) continue; if (only && !only(t)) continue
    const rows = []; const N = t.rows ? t.rows.length : t.n
    for (let i = 0; i < N; i++) { const r = {}; const fx = t.rows ? t.rows[i] : null; t.fields.forEach((f, j) => { r[f.k] = fx && fx[j] !== undefined && fx[j] !== null ? fx[j] : genVal(f, i, r) }); rows.push(r) }
    DB[key] = rows
  }
}
