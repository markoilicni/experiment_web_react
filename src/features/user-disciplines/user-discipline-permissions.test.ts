import { describe, expect, it } from 'vitest'
import { canAssociateOwnDisciplines } from '@/features/user-disciplines/user-discipline-permissions'
import type { Role } from '@/shared/auth/types'

describe('canAssociateOwnDisciplines', () => {
  it('allows SUPER and MANAGER only', () => {
    // Every product role, plus a missing session.
    const roles: Array<Role | undefined> = [
      'SUPER',
      'MANAGER',
      'PDP',
      'USER',
      undefined,
    ]
    expect(roles.map(canAssociateOwnDisciplines)).toEqual([
      true,
      true,
      false,
      false,
      false,
    ])
  })
})
