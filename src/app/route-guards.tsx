import { Navigate, Outlet } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'

/**
 * Blocks anonymous visitors from authenticated routes.
 * @returns The nested route, or a redirect to login.
 */
export function RequireAuth() {
  // Signed-in person, or null when logged out.
  const user = useSessionStore((state) => state.user)
  if (!user) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

/**
 * Keeps signed-in people off the login screen.
 * A temporary-password user is sent to change-password instead of home.
 * @returns The nested route, or a redirect into the app.
 */
export function GuestOnly() {
  // Signed-in person, or null when logged out.
  const user = useSessionStore((state) => state.user)
  if (user?.mustChangePassword) {
    return <Navigate to="/change-password" replace />
  }
  if (user) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}

/**
 * Keeps the app shell closed until the temporary password is replaced.
 * @returns The nested route, or a redirect to change-password.
 */
export function RequirePasswordChanged() {
  // True while this account must still replace its temporary password.
  const mustChangePassword = useSessionStore(
    (state) => state.user?.mustChangePassword ?? false,
  )
  if (mustChangePassword) {
    return <Navigate to="/change-password" replace />
  }
  return <Outlet />
}

/**
 * Limits the change-password route to people who still must replace it.
 * @returns The nested route, or a redirect to home.
 */
export function RequireMustChangePassword() {
  // True while this account must still replace its temporary password.
  const mustChangePassword = useSessionStore(
    (state) => state.user?.mustChangePassword ?? false,
  )
  if (!mustChangePassword) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}
