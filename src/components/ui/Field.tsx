import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'

export function Field({ label, error, children }: { label: ReactNode; error?: string; children: ReactNode }) {
  return (
    <label className={`flex flex-col gap-1 text-xs text-subtle ${error ? '[&_input]:border-bad [&_select]:border-bad' : ''}`}>
      {label}{children}{error && <span className="text-[11.5px] text-bad">{error}</span>}
    </label>
  )
}
export function FormGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-x-3.5 gap-y-2.5">{children}</div>
}
export function Input(p: InputHTMLAttributes<HTMLInputElement>) { return <input {...p} className={`w-full ${p.className ?? ''}`} /> }
export function Select({ options, ...p }: SelectHTMLAttributes<HTMLSelectElement> & { options: (string | { value: string; label: string })[] }) {
  return (
    <select {...p} className={`w-full ${p.className ?? ''}`}>
      {options.map(o => typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  )
}
export function ReadOnly({ children }: { children: ReactNode }) {
  return <div className="border-b border-dashed border-line py-1.5 text-sm text-ink">{children}</div>
}
