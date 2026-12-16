import type { ReactNode } from 'react'

export function Modal({ open, onClose, title, children, actions, wide }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; actions?: ReactNode; wide?: boolean }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-auto bg-scrim/40 px-2 py-10 backdrop-blur-[3px]" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`w-full ${wide ? 'max-w-[980px]' : 'max-w-[620px]'} rounded-[18px] bg-surface p-4 shadow-pop sm:p-5`}>
        <div className="mb-3 flex items-center gap-2"><h2 className="flex-1">{title}</h2>{actions}</div>
        {children}
      </div>
    </div>
  )
}
export function Drawer({ open, onClose, header, children }: { open: boolean; onClose: () => void; header: ReactNode; children: ReactNode }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-[59]" onClick={onClose} />}
      <aside className={`fixed bottom-0 right-0 top-0 z-[60] flex w-full max-w-[760px] flex-col border-l border-line bg-surface shadow-pop transition-transform sm:rounded-l-[18px] ${open ? 'translate-x-0' : 'translate-x-[105%]'}`}>
        <div className="border-b border-line px-4 py-3.5">{header}</div>
        <div className="flex-1 overflow-auto px-4 py-3.5">{children}</div>
      </aside>
    </>
  )
}
