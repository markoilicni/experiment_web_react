import { describe, expect, it } from 'vitest'
import { canManageUserDisciplines } from '@/features/user-disciplines/can-manage-user-disciplines'
import type { User } from '@/features/users/users-types'

/**
 * Builds a minimal user row for permission cases.
 * @param overrides - Fields that differ from the baseline USER.
 * @returns A user suitable for `canManageUserDisciplines`.
 */
function user(overrides: Partial<User> = {}): User {
  return {
    id: 'u-1',
    username: 'sam',
    name: 'Sam',
    email: null,
    phone: null,
    address: null,
    role: 'USER',
    active: true,
    managerId: null,
    pdpId: null,
    mainDisciplineId: null,
    mainDisciplineName: null,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  }
}

describe('canManageUserDisciplines', () => {
  it('allows SUPER for anyone', () => {
    expect(
      canManageUserDisciplines({ id: 'super-1', role: 'SUPER' }, user()),
    ).toBe(true)
  })

  it('allows MANAGER for self and tree members', () => {
    // Tree membership for the manager caller.
    const tree = new Set(['u-2'])
    expect(
      canManageUserDisciplines(
        { id: 'mgr-1', role: 'MANAGER' },
        user({ id: 'mgr-1' }),
        tree,
      ),
    ).toBe(true)
    expect(
      canManageUserDisciplines(
        { id: 'mgr-1', role: 'MANAGER' },
        user({ id: 'u-2' }),
        tree,
      ),
    ).toBe(true)
    expect(
      canManageUserDisciplines(
        { id: 'mgr-1', role: 'MANAGER' },
        user({ id: 'u-3' }),
        tree,
      ),
    ).toBe(false)
  })

  it('allows PDP for self and users with their pdpId', () => {
    expect(
      canManageUserDisciplines(
        { id: 'pdp-1', role: 'PDP' },
        user({ id: 'pdp-1' }),
      ),
    ).toBe(true)
    expect(
      canManageUserDisciplines(
        { id: 'pdp-1', role: 'PDP' },
        user({ id: 'u-1', pdpId: 'pdp-1' }),
      ),
    ).toBe(true)
    expect(
      canManageUserDisciplines(
        { id: 'pdp-1', role: 'PDP' },
        user({ id: 'u-1', pdpId: 'other' }),
      ),
    ).toBe(false)
  })

  it('blocks USER', () => {
    expect(
      canManageUserDisciplines({ id: 'u-1', role: 'USER' }, user({ id: 'u-1' })),
    ).toBe(false)
  })
})
