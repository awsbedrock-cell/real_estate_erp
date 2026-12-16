// Auth seam — the only place that knows how sign-in works.
// With VITE_GOOGLE_CLIENT_ID set, real Google sign-in runs through Google Identity Services (official button).
// Without it the prototype uses a clearly labelled demo sign-in; no Google call is made.
import { persist } from './persist'

export interface AuthUser { name: string; email: string; picture?: string; provider: 'google' | 'demo' | 'platform'; role?: string; token?: string }
const KEY = 'user'
const liveCfg = () => (globalThis as { ERP_LIVE?: { api?: string; googleClientId?: string } }).ERP_LIVE
const liveApi = () => { const c = liveCfg(); return c?.api ? String(c.api).replace(/\/+$/, '') : (globalThis.location?.origin ?? '') }
export const googleClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined) || liveCfg()?.googleClientId

interface GoogleId {
  accounts: { id: {
    initialize(o: { client_id: string; callback: (r: { credential: string }) => void; auto_select?: boolean }): void
    renderButton(el: HTMLElement, o: Record<string, string | number>): void
    disableAutoSelect(): void
  } }
}
const gis = () => (globalThis as unknown as { google?: GoogleId }).google
function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const doc = globalThis.document; if (!doc) { reject(new Error('no document')); return }
    if (doc.querySelector(`script[src="${src}"]`)) { resolve(); return }
    const s = doc.createElement('script'); s.src = src; s.async = true; s.onload = () => resolve(); s.onerror = () => reject(new Error('load')); doc.head.appendChild(s)
  })
}
/** Decode the ID-token payload Google returns (name, email, picture). Verification belongs on the server. */
function decodeJwt(token: string): Record<string, string> {
  const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  const json = decodeURIComponent(Array.from(globalThis.atob(part)).map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''))
  return JSON.parse(json)
}
/** Verified Google credential -> platform session (server verifies aud/iss and provisions per configuration). */
export async function platformOauth(credential: string): Promise<AuthUser> {
  const r = await fetch(liveApi() + '/api/login/oauth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential }) })
  if (!r.ok) throw new Error('Google sign-in rejected (' + r.status + ')')
  const j = await r.json()
  return { name: j.user?.name || j.user?.email, email: j.user?.email, role: j.user?.role, token: j.token, provider: 'platform' }
}

export const auth = {
  current(): AuthUser | null { try { const v = persist.get(KEY); return v ? (JSON.parse(v) as AuthUser) : null } catch { return null } },
  save(u: AuthUser) { persist.set(KEY, JSON.stringify(u)) },
  clear() { persist.remove(KEY); gis()?.accounts.id.disableAutoSelect() },
  /** Render Google's official button into el. Returns false when no client ID is configured or Google cannot load. */
  async renderGoogleButton(el: HTMLElement, onUser: (u: AuthUser) => void): Promise<boolean> {
    if (!googleClientId) return false
    try { await loadScript('https://accounts.google.com/gsi/client') } catch { return false }
    const g = gis(); if (!g) return false
    g.accounts.id.initialize({ client_id: googleClientId, callback: r => { if (liveCfg()) { platformOauth(r.credential).then(onUser).catch(() => {}); return } const p = decodeJwt(r.credential); onUser({ name: p.name ?? p.email, email: p.email, picture: p.picture, provider: 'google' }) } })
    g.accounts.id.renderButton(el, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', width: 320 })
    return true
  },
  /** Demo sign-in used when Google is not configured. */
  demo(name: string, email: string): AuthUser { return { name, email, provider: 'demo' } },
  platformMode(): boolean { return !!liveCfg() },
  /** Platform sign-in: verified credentials -> JWT carrying the engine role. */
  async platformSignIn(email: string, password: string): Promise<AuthUser> {
    const r = await fetch(liveApi() + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
    if (!r.ok) throw new Error('Sign-in failed (' + r.status + ')')
    const j = await r.json()
    return { name: j.user?.name || email, email: j.user?.email || email, role: j.user?.role, token: j.token, provider: 'platform' }
  },
}
