import { describe, expect, it } from 'vitest'
import { canReadTopicComments } from '@/features/comments/can-read-topic-comments'
import type { SessionUser } from '@/shared/auth/types'

/** Signed-in USER used as the base session in these cases. */
const signedIn: SessionUser = {
  id: 'u1',
  username: 'learner',
  name: 'Learner',
  role: 'USER',
  mustChangePassword: false,
}

describe('canReadTopicComments', () => {
  it('requires a signed-in user', () => {
    expect(canReadTopicComments(null)).toBe(false)
    expect(canReadTopicComments(signedIn)).toBe(true)
    expect(
      canReadTopicComments({ ...signedIn, mustChangePassword: true }),
    ).toBe(true)
  })
})
