import { MobileNavDrawer } from '@/app/app-nav/mobile-nav-drawer'
import { NavMenu } from '@/app/app-nav/nav-menu'
import { navGroupsForRole } from '@/app/app-nav/nav-items'
import type { Role } from '@/shared/auth/types'

type AppNavProps = {
  /** Signed-in role that picks Showcase, Manage, or View. */
  role: Role
  /** Ends the session from the mobile drawer. */
  onLogout: () => void
  /** True while logout is in flight. */
  logoutPending: boolean
}

/**
 * Role-aware navigation for the authenticated shell.
 * Desktop keeps horizontal dropdowns; phones use a hamburger drawer with Log out.
 * @param props - Role and logout controls for the mobile drawer.
 * @returns Desktop menus and the mobile drawer for that role.
 */
export function AppNav({ role, onLogout, logoutPending }: AppNavProps) {
  // Groups visible to this role, without topic drill-down links.
  const groups = navGroupsForRole(role)

  return (
    <>
      <nav
        className="hidden flex-wrap items-center gap-1 md:flex"
        aria-label="Main"
      >
        {groups.map((group) => (
          <NavMenu key={group.id} group={group} />
        ))}
      </nav>
      <MobileNavDrawer
        groups={groups}
        onLogout={onLogout}
        logoutPending={logoutPending}
      />
    </>
  )
}
