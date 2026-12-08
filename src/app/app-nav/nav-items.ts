import type { Role } from '@/shared/auth/types'

/** One destination under a top-level menu group. */
export type NavLinkItem = {
  /** Visible label in the dropdown. */
  label: string
  /** In-app path for the link. */
  to: string
}

/** Top-level menu with nested destinations. */
export type NavGroup = {
  /** Stable id for tests and keys. */
  id: 'showcase' | 'manage' | 'view'
  /** Label shown on the bar button. */
  label: string
  /** Links inside this group. */
  items: readonly NavLinkItem[]
}

/** Shared Users + Disciplines entry points under Manage or View. */
const CATALOG_ITEMS: readonly NavLinkItem[] = [
  { label: 'Users', to: '/users' },
  { label: 'Disciplines', to: '/disciplines' },
]

/** SUPER-only component demos under Showcase. */
const SHOWCASE_ITEMS: readonly NavLinkItem[] = [
  { label: 'Data view', to: '/dev/data-view' },
  { label: 'Dropdown', to: '/dev/dropdown' },
  { label: 'Date picker', to: '/dev/date-picker' },
]

/**
 * Builds the role-aware top menu groups.
 * Topic groups and topics stay out of the bar; they are reached by drill-down.
 * @param role - Signed-in role.
 * @returns Ordered groups for the app bar.
 */
export function navGroupsForRole(role: Role): readonly NavGroup[] {
  if (role === 'SUPER') {
    return [
      { id: 'showcase', label: 'Showcase', items: SHOWCASE_ITEMS },
      { id: 'manage', label: 'Manage', items: CATALOG_ITEMS },
    ]
  }

  if (role === 'MANAGER') {
    return [{ id: 'manage', label: 'Manage', items: CATALOG_ITEMS }]
  }

  // PDP and USER browse the same entry points without admin writes.
  return [{ id: 'view', label: 'View', items: CATALOG_ITEMS }]
}
