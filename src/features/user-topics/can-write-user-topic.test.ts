import { describe, expect, it } from 'vitest'
import { canWriteUserTopic } from '@/features/user-topics/can-write-user-topic'
import type { Role } from '@/shared/auth/types'

describe('canWriteUserTopic', () => {
  it('lets SUPER and MANAGER write even when locked', () => {
    expect(canWriteUserTopic('SUPER', 'u1', 'other', true)).toBe(true)
    expect(canWriteUserTopic('MANAGER', 'u1', 'other', true)).toBe(true)
  })

  it('lets the subject write only when unlocked', () => {
    expect(canWriteUserTopic('USER', 'u1', 'u1', false)).toBe(true)
    expect(canWriteUserTopic('USER', 'u1', 'u1', true)).toBe(false)
    expect(canWriteUserTopic('PDP', 'u1', 'u1', false)).toBe(true)
  })

  it('blocks other roles from writing another user', () => {
    // Every non-elevated role acting on someone else.
    const roles: Role[] = ['PDP', 'USER']
    expect(
      roles.map((role) => canWriteUserTopic(role, 'u1', 'u2', false)),
    ).toEqual([false, false])
  })
})
