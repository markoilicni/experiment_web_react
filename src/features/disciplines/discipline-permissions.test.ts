import { describe, expect, it } from 'vitest'
import { canWriteDisciplines } from '@/features/disciplines/discipline-permissions'
import type { Role } from '@/shared/auth/types'

describe('canWriteDisciplines', () => {
  it('allows only SUPER', () => {
    // Every product role, plus a missing session.
    const roles: Array<Role | undefined> = [
      'SUPER',
      'MANAGER',
      'PDP',
      'USER',
      undefined,
    ]
    expect(roles.map(canWriteDisciplines)).toEqual([
      true,
      false,
      false,
      false,
      false,
    ])
  })
})
