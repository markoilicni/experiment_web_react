import { describe, expect, it } from 'vitest'
import { navGroupsForRole } from '@/app/app-nav/nav-items'
import type { Role } from '@/shared/auth/types'

/**
 * Collects every destination path from the groups for a role.
 * @param role - Role under test.
 * @returns Flat list of `to` values.
 */
function pathsFor(role: Role): string[] {
  return navGroupsForRole(role).flatMap((group) =>
    group.items.map((item) => item.to),
  )
}

/**
 * Collects every top-level group id for a role.
 * @param role - Role under test.
 * @returns Group ids in bar order.
 */
function groupIdsFor(role: Role): string[] {
  return navGroupsForRole(role).map((group) => group.id)
}

describe('navGroupsForRole', () => {
  it('gives SUPER Showcase and Manage with catalog and demo links', () => {
    expect(groupIdsFor('SUPER')).toEqual(['showcase', 'manage'])
    expect(pathsFor('SUPER')).toEqual([
      '/dev/data-view',
      '/dev/dropdown',
      '/dev/date-picker',
      '/users',
      '/disciplines',
      '/topic-groups',
    ])
  })

  it('gives MANAGER only Manage, without Showcase', () => {
    expect(groupIdsFor('MANAGER')).toEqual(['manage'])
    expect(pathsFor('MANAGER')).toEqual([
      '/users',
      '/disciplines',
      '/topic-groups',
    ])
  })

  it('gives PDP and USER a View group with the same catalog links', () => {
    expect(groupIdsFor('PDP')).toEqual(['view'])
    expect(groupIdsFor('USER')).toEqual(['view'])
    expect(pathsFor('PDP')).toEqual([
      '/users',
      '/disciplines',
      '/topic-groups',
    ])
    expect(pathsFor('USER')).toEqual([
      '/users',
      '/disciplines',
      '/topic-groups',
    ])
  })

  it('keeps nested topics routes out of every role menu', () => {
    // Roles that appear in the shell.
    const roles: Role[] = ['SUPER', 'MANAGER', 'PDP', 'USER']
    for (const role of roles) {
      // Paths listed for this role.
      const paths = pathsFor(role)
      expect(paths.some((path) => path.includes('/topics'))).toBe(false)
    }
  })
})
