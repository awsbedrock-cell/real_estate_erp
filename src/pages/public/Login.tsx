import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { S } from '../../strings'
import { session, signIn, useStore } from '../../store/session'
import { auth, googleClientId, type AuthUser } from '../../lib/auth'
import { hydrateLive, liveMode } from '../../platform/live'
import { photoCredit, photos } from '../../components/art/media'
import { Field, Input } from '../../components/ui'
import { GoogleMark } from './Home'

export function Login() {
  useStore()
  const T = S.login; const nav = useNavigate(); const loc = useLocation()
  const back = (loc.state as { from?: string } | null)?.from ?? '/dashboard'
  const ref = useRef<HTMLDivElement>(null)
  const [real, setReal] = useState(false)
  const [name, setName] = useState<string>(T.demoName); const [email, setEmail] = useState<string>(T.demoEmail)
  const [pw, setPw] = useState(''); const [err, setErr] = useState('')
  const done = (u: AuthUser) => { signIn(u); void hydrateLive().then(() => nav(back, { replace: true })) }
  const platformDone = () => { setErr(''); auth.platformSignIn(email.trim(), pw).then(done).catch(() => setErr(T.signInFailed)) }
  useEffect(() => { if (session.user) nav(back, { replace: true }) }, [back, nav])
  useEffect(() => { if (ref.current && googleClientId) auth.renderGoogleButton(ref.current, done).then(setReal) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="grid min-h-screen bg-panel lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden overflow-hidden lg:block">
        <img src={photos.tower.src} alt={photos.tower.alt} className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/30 to-dark/40" />
        <div className="absolute inset-x-10 bottom-10 text-white"><p className="max-w-[440px] text-[28px] font-light leading-snug tracking-tight">{T.quote}</p><p className="mt-3 text-[12px] text-white/70">{photoCredit}</p></div>
      </aside>
      <main className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[380px]">
          <Link to="/" className="flex items-end gap-2"><b className="font-logo text-[26px] font-semibold leading-none">{session.company.split(' ').slice(0, 2).join(' ')}</b></Link>
          <h1 className="mt-10 text-[32px] font-light tracking-tight">{T.welcome}</h1>
          <p className="mt-1 text-[14px] text-subtle">{T.sub}</p>
          <div className="mt-8">
            <div ref={ref} className={real ? 'flex justify-center' : 'hidden'} />
            {!real && <>
              <button type="button" onClick={() => liveMode ? platformDone() : done(auth.demo(name.trim() || T.demoName, email.trim() || T.demoEmail))} className="flex w-full items-center justify-center gap-3 rounded-pill border border-line bg-surface px-4 py-3 text-[14.5px] font-medium shadow-card hover:border-dark/30"><GoogleMark />{T.google}</button>
              <p className="mt-2 text-center text-[11.5px] text-subtle">{T.demoNote}</p>
              <div className="my-5 flex items-center gap-3 text-[12px] text-subtle"><span className="h-px flex-1 bg-line" />{T.or}<span className="h-px flex-1 bg-line" /></div>
              <div className="grid gap-3">{!liveMode && <Field label={T.name}><Input value={name} onChange={e => setName(e.target.value)} /></Field>}<Field label={T.email}><Input type="email" value={email} onChange={e => setEmail(e.target.value)} /></Field>{liveMode && <Field label={T.password}><Input type="password" value={pw} onChange={e => setPw(e.target.value)} /></Field>}{err && <p className="text-[12px] text-bad">{err}</p>}
                <button type="button" onClick={() => liveMode ? platformDone() : done(auth.demo(name.trim() || T.demoName, email.trim() || T.demoEmail))} className="rounded-pill bg-dark px-4 py-3 text-[14px] font-medium text-white">{T.demoBtn}</button></div>
            </>}
          </div>
          <p className="mt-8 text-[11.5px] text-subtle">{T.terms}</p>
          <Link to="/" className="mt-2 inline-block text-[13px] font-medium">← {T.back}</Link>
        </div>
      </main>
    </div>
  )
}
