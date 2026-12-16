import { Link } from 'react-router-dom'
import { S } from '../../strings'
import { session, useStore } from '../../store/session'
import { modulePhotos, photoCredit, photos } from '../../components/art/media'
import { fill, today } from '../../lib/format'
import { Icon } from '../../components/ui'

export function Home() {
  useStore()
  const T = S.home; const signedIn = !!session.user
  const go = signedIn ? '/dashboard' : '/login'
  return (
    <div className="min-h-screen bg-panel text-ink">
      <header className="relative min-h-[640px] overflow-hidden text-white sm:min-h-[700px]">
        <img src={photos.skyline.src} alt={photos.skyline.alt} className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/35 to-dark/80" />
        <nav className="relative mx-auto flex max-w-[1240px] items-center gap-6 px-5 py-5 sm:px-8">
          <span className="flex items-end gap-2"><b className="font-logo text-[24px] font-semibold leading-none">{session.company.split(' ').slice(0, 2).join(' ')}</b>
            <svg viewBox="0 0 40 24" className="mb-0.5 h-5 w-9" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M1 23h38M8 23V10h7v13M15 23V4h8v19M23 23V13h6v10M19 4V1" /></svg></span>
          <span className="flex-1" />
          <a href="#modules" className="hidden text-[13.5px] text-white/85 hover:text-white sm:inline">{T.nav.modules}</a>
          <a href="#compliance" className="hidden text-[13.5px] text-white/85 hover:text-white sm:inline">{T.nav.compliance}</a>
          <Link to={go} className="rounded-pill bg-white px-4 py-2 text-[13.5px] font-medium text-ink">{signedIn ? S.nav.dashboard : T.nav.signIn}</Link>
        </nav>
        <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-16 sm:px-8 sm:pt-28">
          <div className="text-[12px] uppercase tracking-[0.24em] text-white/75">{T.kicker}</div>
          <h1 className="mt-3 max-w-[760px] text-[40px] font-light leading-[1.05] tracking-tight text-white sm:text-[64px]">{T.title}</h1>
          <p className="mt-5 max-w-[620px] text-[15.5px] leading-relaxed text-white/80">{T.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={go} className="inline-flex items-center gap-2 rounded-pill bg-white px-5 py-3 text-[14.5px] font-medium text-ink shadow-pop"><GoogleMark />{signedIn ? S.nav.dashboard : T.cta}</Link>
            <a href="#modules" className="inline-flex items-center gap-1.5 rounded-pill border border-white/50 px-5 py-3 text-[14.5px] text-white backdrop-blur-sm">{T.explore}<Icon name="chevron" className="h-4 w-4" /></a>
          </div>
        </div>
      </header>
      <section className="relative z-10 mx-auto -mt-12 grid max-w-[1240px] grid-cols-2 gap-px overflow-hidden rounded-card bg-line px-0 shadow-pop sm:mx-8 lg:mx-auto lg:grid-cols-4">
        {T.stats.map(([n, l]) => <div key={l} className="bg-surface px-6 py-6"><div className="text-[38px] font-light leading-none tracking-tight">{n}</div><div className="mt-2 text-[13px] text-subtle">{l}</div></div>)}
      </section>
      <section id="modules" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
        <h2 className="max-w-[640px] text-[32px] font-light leading-tight tracking-tight sm:text-[40px]">{T.modulesTitle}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">{T.modules.map(([t, d], i) => (
          <article key={t} className="overflow-hidden rounded-card bg-surface shadow-card">
            <img src={modulePhotos[i].src} alt={modulePhotos[i].alt} className="h-52 w-full object-cover" loading="lazy" />
            <div className="p-6"><h3 className="text-[19px] font-normal">{t}</h3><p className="mt-2 text-[14px] leading-relaxed text-subtle">{d}</p></div>
          </article>))}</div>
      </section>
      <section id="compliance" className="bg-dark text-white">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="text-[32px] font-light leading-tight tracking-tight sm:text-[40px]">{T.complianceTitle}</h2>
          <div className="grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2">{T.compliance.map(([t, d]) => <div key={t} className="bg-dark p-6"><div className="text-[20px] font-light text-sage">{t}</div><p className="mt-2 text-[14px] leading-relaxed text-white/70">{d}</p></div>)}</div>
        </div>
      </section>
      <section className="relative overflow-hidden">
        <img src={photos.aerial.src} alt={photos.aerial.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <span className="absolute inset-0 bg-dark/60" />
        <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-center gap-6 px-5 py-20 text-white sm:px-8">
          <p className="flex-1 text-[26px] font-light leading-snug tracking-tight sm:text-[32px]">{T.closing}</p>
          <Link to={go} className="inline-flex items-center gap-2 rounded-pill bg-white px-5 py-3 text-[14.5px] font-medium text-ink"><GoogleMark />{signedIn ? S.nav.dashboard : T.cta}</Link>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-wrap gap-3 px-5 py-8 text-[12.5px] text-subtle sm:px-8"><span className="flex-1">{fill(T.footer, { year: today().slice(0, 4), co: session.company })}</span><span>{photoCredit}</span></footer>
    </div>
  )
}
/** Google "G" mark for the sign-in button, in Google's brand colours (allowed on sign-in buttons). */
export function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-[18px] w-[18px]" aria-hidden="true">
      <path fill="rgb(var(--g-yellow))" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="rgb(var(--g-red))" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="rgb(var(--g-green))" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="rgb(var(--g-blue))" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}
