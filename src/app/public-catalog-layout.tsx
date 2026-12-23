import AppBar from '@mui/material/AppBar'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { Link, Outlet } from 'react-router'
import { AppShell } from '@/app/app-shell'
import { usesAppShellOnCatalog } from '@/app/uses-app-shell-on-catalog'
import { useSessionStore } from '@/features/auth/session-store'

/**
 * Chrome for public canonical catalog pages.
 * Signed-in people who have finished a password change keep the app shell.
 * Anonymous visitors get a light bar with a Sign in link.
 * @returns The public or authenticated layout around the catalog page.
 */
export function PublicCatalogLayout() {
  // Signed-in person, or null when logged out.
  const user = useSessionStore((state) => state.user)

  if (usesAppShellOnCatalog(user)) {
    return <AppShell />
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between', gap: 1 }}>
          <Typography
            variant="h6"
            component={Link}
            to={user ? '/change-password' : '/login'}
            sx={{ color: 'inherit', textDecoration: 'none' }}
          >
            Experiment
          </Typography>
          {user ? (
            <Button component={Link} to="/change-password" color="inherit">
              Change password
            </Button>
          ) : (
            <Button component={Link} to="/login" color="inherit">
              Sign in
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
