import { describe, expect, it } from 'vitest'
import { canWriteTopicGroups } from '@/features/topic-groups/topic-group-permissions'
import type { Role } from '@/shared/auth/types'

describe('canWriteTopicGroups', () => {
  it('allows only SUPER in the phase-1 UI', () => {
    // Every product role, plus a missing session.
    const roles: Array<Role | undefined> = [
      'SUPER',
      'MANAGER',
      'PDP',
      'USER',
      undefined,
    ]
    expect(roles.map(canWriteTopicGroups)).toEqual([
      true,
      false,
      false,
      false,
      false,
    ])
  })
})
