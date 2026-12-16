import { Link } from 'react-router-dom'
import { Icon } from './Icon'

export function Tile({ to, icon, label }: { to: string; icon: string; label: string }) {
  return (
    <Link to={to} className="group flex flex-col items-center justify-between gap-3 rounded-card border border-line bg-surface px-2 pb-2.5 pt-5 text-ink shadow-card transition hover:-translate-y-0.5 hover:border-primary-soft hover:shadow-pop sm:min-h-[168px] sm:gap-4 sm:pt-7">
      <span className="grid h-[68px] w-[68px] place-items-center rounded-full border border-primary-soft/60 bg-peach shadow-[0_0_0_6px_rgb(var(--tile-ring))] sm:h-[88px] sm:w-[88px]">
        <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-nav text-gold transition group-hover:bg-primary-strong group-hover:text-white sm:h-[52px] sm:w-[52px]"><Icon name={icon} className="h-[21px] w-[21px] sm:h-6 sm:w-6" /></span>
      </span>
      <span className="w-full border-t border-line pt-2 text-center font-display text-[16px] font-semibold sm:text-[17px]">{label}</span>
    </Link>
  )
}
