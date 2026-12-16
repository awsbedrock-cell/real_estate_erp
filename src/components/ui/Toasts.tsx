import { session, useStore } from '../../store/session'

export function Toasts() {
  useStore()
  const tone = { ok: 'border-l-ok', warn: 'border-l-warn', bad: 'border-l-bad' }
  return (
    <div className="pointer-events-none fixed bottom-3 left-3 right-3 z-[90] flex flex-col gap-1.5 sm:left-auto sm:w-[400px]">
      {session.toasts.map(t => <div key={t.id} className={`rounded-xl border border-l-4 border-line bg-surface px-3 py-2.5 text-[13px] text-ink shadow-pop ${tone[t.tone]}`}>{t.msg}</div>)}
    </div>
  )
}
