import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Button, Dot, Icon, Input, Modal, Select, Toasts } from '../ui'
import { S } from '../../strings'
import { session, setCompany, setPlant, setRole, useStore } from '../../store/session'
import { ROLE_LIST } from '../../lib/access'
import { onKeyDown, scrollToTop } from '../../lib/dom'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import { WORKBENCHES, entityPath, screenPath, wbPath } from '../../config/navigation'
import { bpmlActivities } from '../../data/bpml'
import { l5ToScreen } from '../../data/traceability'
import { glossary } from '../../data/glossary'
import { govText } from '../../strings/pages/gov'
import { DEMO, ST } from '../../data/codes'
import { plantRows as projectRows } from '../../data/plant'
import { approvalRows } from '../../data/approval'
import { photoCredit, photos } from '../art/media'

function pageTitle(path: string) {
  if (path === '/dashboard') return { t: S.wb.home.title, s: S.nav.homeCrumb }
  if (path === '/docs') return { t: govText.ba.all, s: govText.ba.allSub }
  const m = path.match(/^\/(w|e)\/(.+)$/)
  if (m?.[1] === 'w' && S.wb[m[2]]) { const w = WORKBENCHES.find(x => x.key === m[2]); return { t: S.wb[m[2]].title, s: `${S.modules[w?.module ?? 'HOME']} · ${w?.area ?? ''}` } }
  if (m?.[1] === 'e' && ENTITIES[m[2]]) { const e = ENTITIES[m[2]].meta; return { t: e.title, s: `${S.modules[e.module]} · ${e.area}` } }
  return { t: '', s: '' }
}

function SearchBox({ onDone }: { onDone: () => void }) {
  const [q, setQ] = useState('')
  const ql = q.trim().toLowerCase()
  const screens = ql.length < 2 ? [] : [
    ...WORKBENCHES.map(w => ({ to: wbPath(w.key), t: S.wb[w.key].title, s: `${S.search.workbench} · ${S.modules[w.module]}` })),
    ...ENTITY_ORDER.map(k => ({ to: entityPath(k), t: ENTITIES[k].meta.title, s: `${S.search.table} · ${ENTITIES[k].meta.area}` })),
  ].filter(x => (x.t + x.s).toLowerCase().includes(ql)).slice(0, 10)
  const acts = ql.length < 2 ? [] : bpmlActivities.filter(a => (a.l5 + a.what + a.uc).toLowerCase().includes(ql)).slice(0, 8)
  const docs: { to: string; id: string; t: string }[] = []
  if (ql.length >= 2) for (const k of ENTITY_ORDER) { const d = ENTITIES[k]; for (const r of d.rows) { const id = String(r[d.meta.idField] ?? ''); if (id.toLowerCase().includes(ql)) docs.push({ to: `${entityPath(k)}?q=${encodeURIComponent(id)}`, id, t: d.meta.title }); if (docs.length > 12) break } if (docs.length > 12) break }
  const sec = (title: string, items: React.ReactNode[]) => <><h3 className="mb-1 mt-3">{title}</h3>{items.length ? items : <span className="text-subtle">{S.search.none}</span>}</>
  return (
    <div>
      <Input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder={S.search.placeholder} className="text-base" />
      {ql.length < 2 ? <p className="mt-2 text-xs text-subtle">{S.search.hint}</p> : <>
        {sec(S.search.screens, screens.map(x => <div key={x.to}><Link to={x.to} onClick={onDone} className="font-medium text-primary">{x.t}</Link> <span className="text-xs text-subtle">{x.s}</span></div>))}
        {sec(S.search.activities, acts.map(a => <div key={a.l5}><Link to={screenPath(l5ToScreen[a.l5.split(' - ')[0]] ?? '')} onClick={onDone} className="font-medium text-primary">{a.l5}</Link> <span className="text-xs text-subtle">{a.what}</span></div>))}
        {sec(S.search.documents, docs.map(d => <div key={d.to}><Link to={d.to} onClick={onDone} className="font-medium text-primary">{d.id}</Link> <span className="text-xs text-subtle">{d.t}</span></div>))}
      </>}
    </div>
  )
}

export function Shell() {
  useStore()
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [help, setHelp] = useState(false)
  const [client, setClient] = useState(false)
  const [name, setName] = useState(session.company)
  const [gq, setGq] = useState('')
  useEffect(() => { setMenu(false); scrollToTop() }, [pathname])
  useEffect(() => onKeyDown(e => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); setSearch(true) } if (e.key === 'Escape') { setSearch(false); setHelp(false); setClient(false) } }), [])
  const pt = pageTitle(pathname)
  const ib = 'grid h-[36px] w-[36px] flex-none place-items-center rounded-full border border-line bg-surface text-ink'
  const pill = 'min-h-[34px] rounded-pill border-line bg-surface text-[12.5px] text-ink'
  const pending = approvalRows.filter(a => a.st === ST.Pending).length
  return (
    <div className="min-h-screen p-1.5 sm:p-4 lg:p-7">
      <img src={photos.skyline.src} alt="" className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-scrim/10 via-transparent to-scrim/30" />
      <div className="mx-auto grid max-w-[1560px] gap-4 rounded-[22px] border border-white/40 bg-panel/95 p-2.5 shadow-pop backdrop-blur-md sm:p-3.5 lg:grid-cols-[244px_minmax(0,1fr)] lg:p-5">
      <Sidebar open={menu} onClose={() => setMenu(false)} onClient={() => { setName(session.company); setClient(true) }} />
      <main className="min-w-0">
        <header className="sticky top-1.5 z-20 mb-4 flex flex-wrap items-center gap-2 rounded-card bg-panel/90 px-1 py-1.5 backdrop-blur xl:top-7 xl:flex-nowrap">
          <button type="button" className={`${ib} lg:hidden`} onClick={() => setMenu(true)} aria-label={S.nav.menu}><Icon name="menu" /></button>
          <div className="min-w-0 flex-[1_1_calc(100%-150px)] xl:max-w-[300px] xl:flex-none"><b className="block truncate text-[19px] font-normal leading-tight tracking-tight">{pt.t}</b><span className="block truncate text-[11.5px] text-subtle">{pt.s}</span></div>
          <button type="button" onClick={() => setSearch(true)} title={S.nav.search} className="order-6 inline-flex h-[36px] flex-[1_1_100%] items-center gap-2 rounded-pill border border-line bg-surface px-3.5 text-[13px] text-subtle xl:order-none xl:ml-4 xl:w-[280px] xl:flex-none"><Icon name="search" />{S.search.short}</button>
          <span className="hidden flex-1 xl:block" />
          <Link to="/docs" className={`inline-flex h-[36px] flex-none items-center gap-1.5 rounded-pill border px-3 text-[12.5px] font-medium ${pathname === '/docs' ? 'border-dark bg-dark text-white' : 'border-line bg-surface text-ink'}`}><Icon name="doc" />{govText.ba.docs}</Link>
          <button type="button" className={`${ib} font-semibold`} onClick={() => setHelp(true)} title={S.nav.help}>?</button>
          <Link to="/w/approvals" title={S.nav.approvals} className="relative grid h-[36px] w-[36px] flex-none place-items-center rounded-full bg-dark text-white"><Icon name="bell" />{pending > 0 && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-panel bg-ok" />}</Link>
          <Select className={`${pill} order-5 flex-[1_1_calc(50%-8px)] xl:order-none xl:max-w-[190px] xl:flex-none`} value={session.plant} onChange={e => setPlant(e.target.value)}
            options={[{ value: DEMO.AllPlants, label: S.nav.allPlantsConsolidated }, ...projectRows.map(p => ({ value: p.projectCode, label: `${p.projectCode} – ${p.projectName.split(' — ')[0]}` }))]} title={S.nav.project} />
          <label className="order-5 flex flex-[1_1_calc(50%-8px)] items-center gap-2 xl:order-none xl:flex-none">
            <span className="grid h-[36px] w-[36px] flex-none place-items-center rounded-full bg-sage text-[12px] font-semibold text-sage-ink">{session.role.split(' ').map(w => w[0]).join('').slice(0, 2)}</span>
            <span className="min-w-0 leading-tight">
              <select className="!min-h-0 max-w-[170px] border-0 bg-transparent p-0 text-[13px] font-medium text-ink focus:ring-0" value={session.role} title={S.nav.role} onChange={e => setRole(e.target.value)}>{ROLE_LIST.map(r => <option key={r} value={r}>{r}</option>)}</select>
              <span className="block max-w-[170px] truncate text-[11px] text-subtle">{S.nav.switchRole}</span></span>
          </label>
        </header>
        <Outlet />
      </main>
      </div>
      <p className="mx-auto mt-2 max-w-[1560px] px-2 text-right text-[10.5px] text-white/80">{photoCredit}</p>
      <Modal open={search} onClose={() => setSearch(false)} title={S.search.screens}><SearchBox onDone={() => setSearch(false)} /></Modal>
      <Modal open={client} onClose={() => setClient(false)} title={S.client.title} actions={<><Button onClick={() => setClient(false)}>{S.client.cancel}</Button><Button variant="primary" onClick={() => { setCompany(name.trim() || session.company); setClient(false) }}>{S.client.save}</Button></>}>
        <p className="mb-2 text-subtle">{S.client.hint}</p><Input value={name} onChange={e => setName(e.target.value)} />
      </Modal>
      <Modal open={help} onClose={() => setHelp(false)} title={S.help.title} actions={<Button onClick={() => setHelp(false)}>{S.help.close}</Button>}>
        <div className="mb-2 flex flex-wrap gap-4 text-[12.5px] text-subtle"><span className="inline-flex items-center gap-1"><Dot tone="ok" />{S.help.legendOk}</span><span className="inline-flex items-center gap-1"><Dot tone="warn" />{S.help.legendWarn}</span><span className="inline-flex items-center gap-1"><Dot tone="bad" />{S.help.legendBad}</span></div>
        <Input value={gq} onChange={e => setGq(e.target.value)} placeholder={S.help.searchWord} />
        <div className="mt-2">{glossary.filter(g => (g.term + g.meaning).toLowerCase().includes(gq.toLowerCase())).map(g => <div key={g.term} className="grid grid-cols-[120px_1fr] gap-2.5 border-b border-line py-1.5 text-[13.5px] sm:grid-cols-[150px_1fr]"><b>{g.term}</b><span>{g.meaning}</span></div>)}</div>
        <h3 className="mt-3">{S.help.tips}</h3><ul className="ml-4 list-disc text-xs"><li>{S.help.tip1}</li><li>{S.help.tip2}</li><li>{S.help.tip3}</li><li>{S.help.tip4}</li></ul>
      </Modal>
      <Toasts />
    </div>
  )
}
