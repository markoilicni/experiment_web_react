import { NavMenu } from '@/app/app-nav/nav-menu'
import { navGroupsForRole } from '@/app/app-nav/nav-items'
import type { Role } from '@/shared/auth/types'

type AppNavProps = {
  /** Signed-in role that picks Showcase, Manage, or View. */
  role: Role
}

/**
 * Role-aware top menus for the authenticated shell.
 * @param props - The caller's role.
 * @returns Showcase / Manage / View dropdowns for that role.
 */
export function AppNav({ role }: AppNavProps) {
  // Groups visible to this role, without topic drill-down links.
  const groups = navGroupsForRole(role)

  return (
    <nav className="flex flex-wrap items-center gap-1" aria-label="Main">
      {groups.map((group) => (
        <NavMenu key={group.id} group={group} />
      ))}
    </nav>
  )
}
