import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { session, useStore } from '../../store/session'

/** Screens behind sign-in: without a user the visitor goes to /login and comes back afterwards. */
export function RequireAuth({ children }: { children: ReactNode }) {
  useStore()
  const loc = useLocation()
  if (!session.user) return <Navigate to="/login" replace state={{ from: loc.pathname + loc.search }} />
  return <>{children}</>
}
