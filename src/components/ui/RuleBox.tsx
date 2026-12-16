import type { ReactNode } from 'react'
import { ruleText } from '../../strings/rules'

export interface RuleResultView { id: string; ok: boolean | 'warn'; msg: string; title: string }
/** Passed checks are one quiet line; warnings and blocks stand out. */
export function RuleBox({ r }: { r: RuleResultView }) {
  if (r.ok === true) return (
    <div className="my-0.5 flex items-center gap-2 border-l-[3px] border-ok px-2.5 py-0.5 text-[13px]"><b className="text-ok">✓</b><span className="flex-1">{r.msg}</span><code title={r.title} className="text-[11px] text-subtle">{r.id}</code></div>
  )
  const tone = r.ok === 'warn' ? 'border-warn bg-warn/[0.09]' : 'border-bad bg-bad/[0.08]'
  return (
    <div className={`my-1.5 rounded-ctl border-l-[3px] px-2.5 py-2 text-[13px] ${tone}`}>
      <div className="flex flex-wrap items-center gap-2"><b>{r.ok === 'warn' ? '! ' + ruleText.check : '✕ ' + ruleText.blocked}</b><span className="flex-1">{r.title}</span><code className="text-[11px] text-subtle">{r.id}</code></div>
      <div className="mt-0.5">{r.msg}</div>
    </div>
  )
}
export function Notice({ tone = 'info', children }: { tone?: 'ok' | 'warn' | 'bad' | 'info'; children: ReactNode }) {
  const c = { ok: 'border-ok bg-ok/[0.08]', warn: 'border-warn bg-warn/[0.09]', bad: 'border-bad bg-bad/[0.08]', info: 'border-info bg-muted' }[tone]
  return <div className={`my-1.5 rounded-ctl border-l-[3px] px-2.5 py-2 text-[13px] ${c}`}>{children}</div>
}
