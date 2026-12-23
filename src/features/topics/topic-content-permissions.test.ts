import { describe, expect, it } from 'vitest'
import { canWriteTopicContent } from '@/features/topics/topic-content-permissions'
import type { Role } from '@/shared/auth/types'

describe('canWriteTopicContent', () => {
  it('allows SUPER and PDP catalog writers', () => {
    // Every product role, plus a missing session.
    const roles: Array<Role | undefined> = [
      'SUPER',
      'MANAGER',
      'PDP',
      'USER',
      undefined,
    ]
    expect(roles.map(canWriteTopicContent)).toEqual([
      true,
      false,
      true,
      false,
      false,
    ])
  })
})
