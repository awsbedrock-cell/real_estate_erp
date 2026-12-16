// THE route map — every screen of the site is listed here, in one place.
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { ENTITY_ORDER } from './data'
import { entityPath } from './config/navigation'
import { Dashboard } from './pages/Dashboard'
import { Home } from './pages/public/Home'
import { Login } from './pages/public/Login'
import { RequireAuth } from './components/layout/RequireAuth'
import { EntityPage } from './pages/EntityPage'
import { DocsPage } from './pages/ModuleBook'
import { Overview } from './pages/home/Overview'
import { Approvals } from './pages/home/Approvals'
import { Walker } from './pages/gov/Walker'
import { Kpi } from './pages/gov/Kpi'
import { DocLog } from './pages/gov/DocLog'
import { Coverage } from './pages/gov/Coverage'
import { RulesRegistry } from './pages/gov/RulesRegistry'
import { Rbac } from './pages/gov/Rbac'
import { Gaps } from './pages/gov/Gaps'
import { Upload } from './pages/gov/Upload'
import { Print } from './pages/gov/Print'
import { Leads } from './pages/sales/Leads'
import { Inventory } from './pages/sales/Inventory'
import { Booking } from './pages/sales/Booking'
import { Demand } from './pages/sales/Demand'
import { Collections } from './pages/sales/Collections'
import { Changes } from './pages/sales/Changes'
import { Possession } from './pages/sales/Possession'
import { Facility } from './pages/sales/Facility'
import { Leasing } from './pages/build/Leasing'
import { Projects } from './pages/build/Projects'
import { Infra } from './pages/build/Infra'
import { Quality } from './pages/build/Quality'
import { P2p } from './pages/build/P2p'
import { Maintenance } from './pages/build/Maintenance'
import { Land } from './pages/fin/Land'
import { PayRun } from './pages/fin/PayRun'
import { Tax } from './pages/fin/Tax'
import { RevRec } from './pages/fin/RevRec'
import { Financials } from './pages/fin/Financials'

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<RequireAuth><Shell /></RequireAuth>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/w/overview" element={<Overview />} />
          <Route path="/w/approvals" element={<Approvals />} />
          <Route path="/w/walker" element={<Walker />} />
          <Route path="/w/kpi" element={<Kpi />} />
          <Route path="/w/docs" element={<DocLog />} />
          <Route path="/w/coverage" element={<Coverage />} />
          <Route path="/w/rules" element={<RulesRegistry />} />
          <Route path="/w/rbac" element={<Rbac />} />
          <Route path="/w/gaps" element={<Gaps />} />
          <Route path="/w/upload" element={<Upload />} />
          <Route path="/w/print" element={<Print />} />
          <Route path="/w/leads" element={<Leads />} />
          <Route path="/w/inventory" element={<Inventory />} />
          <Route path="/w/booking" element={<Booking />} />
          <Route path="/w/demand" element={<Demand />} />
          <Route path="/w/collect" element={<Collections />} />
          <Route path="/w/changes" element={<Changes />} />
          <Route path="/w/possession" element={<Possession />} />
          <Route path="/w/facility" element={<Facility />} />
          <Route path="/w/leasing" element={<Leasing />} />
          <Route path="/w/projects" element={<Projects />} />
          <Route path="/w/infra" element={<Infra />} />
          <Route path="/w/quality" element={<Quality />} />
          <Route path="/w/p2p" element={<P2p />} />
          <Route path="/w/maint" element={<Maintenance />} />
          <Route path="/w/land" element={<Land />} />
          <Route path="/w/payrun" element={<PayRun />} />
          <Route path="/w/tax" element={<Tax />} />
          <Route path="/w/revrec" element={<RevRec />} />
          <Route path="/w/fin" element={<Financials />} />
          {ENTITY_ORDER.map(k => <Route key={k} path={entityPath(k)} element={<EntityPage key={k} entityKey={k} />} />)}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
