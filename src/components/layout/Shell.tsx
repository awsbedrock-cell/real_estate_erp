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
import { DEMO } from '../../data/codes'
import { plantRows as projectRows } from '../../data/plant'

function pageTitle(path: string) {
  if (path === '/') return { t: S.wb.home.title, s: S.nav.homeCrumb }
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
  const ib = 'grid h-[34px] w-[34px] flex-none place-items-center rounded-full border border-line bg-surface text-ink'
  const pill = 'min-h-[32px] rounded-pill border-line bg-peach text-[12.5px] font-medium text-primary-strong'
  return (
    <div className="grid gap-4 p-2.5 sm:p-3 lg:grid-cols-[270px_minmax(0,1fr)] lg:p-4">
      <Sidebar open={menu} onClose={() => setMenu(false)} onClient={() => { setName(session.company); setClient(true) }} />
      <main className="min-w-0">
        <header className="sticky top-2 z-20 mb-3 flex flex-wrap items-center gap-2 rounded-card border border-line bg-surface px-2.5 py-2 shadow-card lg:top-4 lg:flex-nowrap lg:px-3.5 lg:py-2.5">
          <button type="button" className={`${ib} rounded-ctl lg:hidden`} onClick={() => setMenu(true)} aria-label={S.nav.menu}><Icon name="menu" /></button>
          <div className="min-w-0 flex-[1_1_calc(100%-150px)] lg:max-w-[260px] lg:flex-none"><b className="block truncate font-display text-[19px] font-semibold leading-tight">{pt.t}</b><span className="block truncate text-[11.5px] text-subtle">{pt.s}</span></div>
          <span className="hidden flex-1 lg:block" />
          <Link to="/docs" className={`inline-flex h-[34px] flex-none items-center gap-1.5 rounded-pill border px-3 text-[12.5px] font-semibold ${pathname === '/docs' ? 'border-primary bg-primary text-white' : 'border-line bg-surface text-primary-strong'}`}><Icon name="doc" />{govText.ba.docs}</Link>
          <button type="button" className={ib} onClick={() => setSearch(true)} title={S.nav.search}><Icon name="search" /></button>
          <button type="button" className={`${ib} font-bold text-primary-strong`} onClick={() => setHelp(true)} title={S.nav.help}>?</button>
          <Select className={`${pill} order-5 flex-[1_1_calc(50%-8px)] lg:order-none lg:max-w-[200px] lg:flex-none`} value={session.plant} onChange={e => setPlant(e.target.value)}
            options={[{ value: DEMO.AllPlants, label: S.nav.allPlantsConsolidated }, ...projectRows.map(p => ({ value: p.projectCode, label: `${p.projectCode} – ${p.projectName.split(' — ')[0]}` }))]} title={S.nav.project} />
          <Select className={`${pill} order-5 flex-[1_1_calc(50%-8px)] lg:order-none lg:max-w-[200px] lg:flex-none`} value={session.role} title={S.nav.role} onChange={e => setRole(e.target.value)} options={ROLE_LIST} />
        </header>
        <Outlet />
      </main>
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
