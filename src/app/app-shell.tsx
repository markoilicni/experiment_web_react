import AppBar from '@mui/material/AppBar'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router'
import { AppNav } from '@/app/app-nav'
import { logoutRequest } from '@/features/auth/auth-api'
import { useSessionStore } from '@/features/auth/session-store'
import { queryClient } from '@/shared/api/query-client'

/**
 * Authenticated chrome: brand, role-aware menus, logout, and page outlet.
 * @returns The app bar and the nested route content.
 */
export function AppShell() {
  // Sends the browser to login after logout.
  const navigate = useNavigate()
  // Signed-in person. RequireAuth guarantees this is set.
  const user = useSessionStore((state) => state.user)
  // Clears tokens and the Zustand user.
  const clearSession = useSessionStore((state) => state.clearSession)
  // True while the logout request is in flight.
  const [pending, setPending] = useState(false)

  /**
   * Ends the session and clears cached server data for the next login.
   */
  async function onLogout() {
    setPending(true)
    try {
      await logoutRequest()
    } catch {
      // Discarding the client session is the real logout effect.
    }
    clearSession()
    // Drop the previous user's lists so the next login does not reuse them.
    queryClient.clear()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between', gap: 1 }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ color: 'inherit', textDecoration: 'none' }}
          >
            Experiment
          </Typography>
          <div className="flex items-center gap-1 sm:gap-2">
            {user ? (
              <AppNav
                role={user.role}
                onLogout={() => void onLogout()}
                logoutPending={pending}
              />
            ) : null}
            {/* Desktop only; phones use Log out inside the hamburger drawer (#83). */}
            <Button
              color="inherit"
              sx={{ display: { xs: 'none', md: 'inline-flex' } }}
              onClick={() => void onLogout()}
              disabled={pending}
            >
              Log out
            </Button>
          </div>
        </Toolbar>
      </AppBar>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
