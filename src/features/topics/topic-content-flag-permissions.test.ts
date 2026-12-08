import { describe, expect, it } from 'vitest'
import { canWriteTopicContentFlags } from '@/features/topics/topic-content-flag-permissions'
import type { Role } from '@/shared/auth/types'

describe('canWriteTopicContentFlags', () => {
  it('allows SUPER and MANAGER only', () => {
    // Every product role, plus a missing session.
    const roles: Array<Role | undefined> = [
      'SUPER',
      'MANAGER',
      'PDP',
      'USER',
      undefined,
    ]
    expect(roles.map(canWriteTopicContentFlags)).toEqual([
      true,
      true,
      false,
      false,
      false,
    ])
  })
})
