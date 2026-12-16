// Storage seam — the only place that touches browser storage. Keys are namespaced `app:*`.
const NS = 'app:'
export const persist = {
  get(key: string): string | null {
    try { return globalThis.localStorage?.getItem(NS + key) ?? null } catch { return null }
  },
  remove(key: string): void {
    try { globalThis.localStorage?.removeItem(NS + key) } catch { /* storage unavailable */ }
  },
  set(key: string, value: string): void {
    try { globalThis.localStorage?.setItem(NS + key, value) } catch { /* storage unavailable */ }
  },
}
