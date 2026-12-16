import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'default' | 'primary' | 'danger' | 'ghost'
const base = 'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-ctl border font-medium transition disabled:cursor-not-allowed disabled:opacity-45'
const sizes = { md: 'min-h-[34px] px-3 py-1.5 text-sm', sm: 'min-h-[28px] px-2 py-0.5 text-[13px]' }
const variants: Record<Variant, string> = {
  default: 'border-line bg-surface text-ink hover:border-primary-soft hover:bg-muted',
  primary: 'border-primary bg-primary text-white shadow-glow hover:bg-primary-strong',
  danger: 'border-bad bg-bad text-white',
  ghost: 'border-transparent bg-transparent text-ink hover:bg-muted',
}
export const btnClass = (v: Variant = 'default', s: 'md' | 'sm' = 'md') => `${base} ${sizes[s]} ${variants[v]}`

export function Button({ variant = 'default', size = 'md', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'md' | 'sm' }) {
  return <button type="button" className={`${btnClass(variant, size)} ${className}`} {...p} />
}
export function LinkButton({ to, variant = 'default', size = 'md', children }: { to: string; variant?: Variant; size?: 'md' | 'sm'; children: ReactNode }) {
  return <Link to={to} className={btnClass(variant, size)}>{children}</Link>
}
