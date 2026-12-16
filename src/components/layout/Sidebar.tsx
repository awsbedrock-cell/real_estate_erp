import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import { GOV_MENU, MODULE_ICON, MODULE_ORDER, WORKBENCHES, entityPath, wbPath } from '../../config/navigation'
import { S } from '../../strings'
import { session, signOut, useStore } from '../../store/session'
import { approvalRows } from '../../data/approval'
import { Icon } from '../ui'
import { DEMO, ST } from '../../data/codes'
import { brand } from '../../config/brand'

function Item({ to, label, icon, extra, active }: { to: string; label: string; icon?: string; extra?: React.ReactNode; active: boolean }) {
  return (
    <Link to={to} className={`my-px flex items-center gap-2.5 rounded-[9px] px-2.5 py-[5px] text-[13px] ${icon ? 'text-nav-ink' : 'pl-[37px] text-[12.5px] text-nav-subtle'} ${active ? 'bg-dark !text-white' : 'hover:bg-nav-2 hover:text-nav-ink'}`}>
      {icon && <Icon name={icon} className="h-[17px] w-[17px] opacity-80" />}<span className="flex-1">{label}</span>{extra}
    </Link>
  )
}
function Group({ icon, label, open, children }: { icon: string; label: string; open: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group">
      <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-[9px] px-2.5 py-[5px] text-[13px] text-nav-ink hover:bg-nav-2 [&::-webkit-details-marker]:hidden">
        <Icon name={icon} className="h-[17px] w-[17px] opacity-80" /><span className="flex-1">{label}</span><Icon name="chevron" className="h-3.5 w-3.5 text-nav-subtle transition group-open:rotate-90" />
      </summary>
      {children}
    </details>
  )
}
export function Sidebar({ open, onClose, onClient }: { open: boolean; onClose: () => void; onClient: () => void }) {
  useStore()
  const { pathname } = useLocation(); const nav = useNavigate()
  const pending = approvalRows.filter(a => a.st === ST.Pending).length
  const mod = (m: string) => {
    const wbs = WORKBENCHES.filter(w => w.module === m)
    const ents = ENTITY_ORDER.filter(k => ENTITIES[k].meta.module === m)
    const isOpen = wbs.some(w => pathname === wbPath(w.key)) || ents.some(k => pathname === entityPath(k))
    return (
      <Group key={m} icon={MODULE_ICON[m]} label={S.modules[m]} open={isOpen}>
        {wbs.map(w => <Item key={w.key} to={wbPath(w.key)} label={S.wb[w.key].title} active={pathname === wbPath(w.key)} />)}
        {wbs.length > 0 && <div className="my-1 ml-[37px] mr-2.5 h-px bg-line" />}
        {ents.map(k => <Item key={k} to={entityPath(k)} label={ENTITIES[k].meta.title} active={pathname === entityPath(k)} />)}
      </Group>
    )
  }
  const govOpen = GOV_MENU.some(k => pathname === wbPath(k))
  return (
    <>
      <nav className={`fixed inset-y-0 left-0 z-[80] flex w-[min(290px,86vw)] flex-col gap-2 bg-nav p-2.5 transition-transform lg:sticky lg:top-7 lg:z-auto lg:h-[calc(100vh-96px)] lg:w-auto lg:translate-x-0 lg:border-r lg:border-line lg:bg-transparent lg:p-0 lg:pr-3 ${open ? 'translate-x-0 shadow-pop' : '-translate-x-[105%]'}`}>
        <div className="flex items-end gap-2 px-2 pb-4 pt-2">
          <span className="min-w-0"><b className="block truncate font-logo text-[21px] font-semibold leading-[1.05] text-nav-ink">{session.company.split(' ').slice(0, 2).join(' ')}</b><span className="block truncate text-[10.5px] uppercase tracking-[0.2em] text-nav-subtle">{brand.product}</span></span>
          <svg viewBox="0 0 40 24" className="mb-1 h-5 w-9 flex-none text-nav-ink" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M1 23h38M8 23V10h7v13M15 23V4h8v19M23 23V13h6v10M19 4V1" /></svg>
        </div>
        <div className="flex-1 overflow-auto p-0.5">
          <Item to="/dashboard" label={S.nav.dashboard} icon="home" active={pathname === '/dashboard'} />
          {MODULE_ORDER.map(mod)}
          <Item to={wbPath('approvals')} label={S.nav.approvals} icon="apr" active={pathname === wbPath('approvals')} extra={<span className="rounded-pill bg-sage px-2 text-xs text-sage-ink">{pending}</span>} />
          <Group icon="gov" label={S.nav.governance} open={govOpen}>{GOV_MENU.map(k => <Item key={k} to={wbPath(k)} label={S.wb[k].title} active={pathname === wbPath(k)} />)}</Group>
          {mod('ADM')}
        </div>
        <div className="flex items-center gap-2.5 rounded-ctl border border-line bg-surface px-3 py-2">
          {session.user?.picture ? <img src={session.user.picture} alt="" className="h-[30px] w-[30px] flex-none rounded-full object-cover" /> : <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-sage text-xs font-semibold text-sage-ink">{(session.user?.name ?? session.role).split(' ').map(w => w[0]).join('').slice(0, 2)}</span>}
          <button type="button" onClick={onClient} title={S.nav.changeClient} className="min-w-0 flex-1 text-left"><b className="block truncate text-[13px] text-nav-ink">{session.user?.name ?? session.role}</b><span className="block truncate text-xs text-nav-subtle">{session.user?.email ?? (session.plant === DEMO.AllPlants ? S.nav.allPlants : session.plant)}</span></button>
          <button type="button" onClick={() => { signOut(); nav('/') }} className="rounded-pill border border-line px-2 py-1 text-[11.5px] hover:bg-muted" title={S.signOut}>{S.signOut}</button>
        </div>
      </nav>
      {open && <div className="fixed inset-0 z-[79] bg-scrim/30 lg:hidden" onClick={onClose} />}
    </>
  )
}
