import { DASHBOARD_TILES } from '../config/navigation'
import { S } from '../strings'
import { Tile } from '../components/ui'

export function Dashboard() {
  return (
    <div className="rounded-[18px] border border-line bg-peach/50 p-2.5 sm:p-3.5">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-5">
        {DASHBOARD_TILES.map(t => <Tile key={t.to} to={t.to} icon={t.icon} label={S.tiles[t.label]} />)}
      </div>
    </div>
  )
}
