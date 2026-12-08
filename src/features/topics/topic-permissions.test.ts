import { describe, expect, it } from 'vitest'
import { canWriteTopics } from '@/features/topics/topic-permissions'
import type { Role } from '@/shared/auth/types'

describe('canWriteTopics', () => {
  it('allows only SUPER in the phase-1 UI', () => {
    // Every product role, plus a missing session.
    const roles: Array<Role | undefined> = [
      'SUPER',
      'MANAGER',
      'PDP',
      'USER',
      undefined,
    ]
    expect(roles.map(canWriteTopics)).toEqual([
      true,
      false,
      false,
      false,
      false,
    ])
  })
})
