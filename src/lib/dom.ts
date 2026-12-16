// DOM seam — keyboard, clipboard, scroll. Components never touch window/document directly.
export function onKeyDown(handler: (e: KeyboardEvent) => void): () => void {
  globalThis.addEventListener('keydown', handler)
  return () => globalThis.removeEventListener('keydown', handler)
}
export function copyText(text: string): Promise<void> {
  return globalThis.navigator?.clipboard ? globalThis.navigator.clipboard.writeText(text) : Promise.reject(new Error('clipboard'))
}
export function scrollToTop(): void {
  globalThis.scrollTo?.(0, 0)
}
export function rootElement(): HTMLElement {
  return globalThis.document.getElementById('root') as HTMLElement
}
