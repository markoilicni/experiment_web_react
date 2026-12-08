import { describe, expect, it } from 'vitest'
import {
  canAdminDeleteComments,
  canDeleteComment,
  canEditOwnComment,
} from '@/features/comments/comment-permissions'
import type { Role } from '@/shared/auth/types'

describe('canAdminDeleteComments', () => {
  it('allows SUPER and MANAGER only', () => {
    // Every product role, plus a missing session.
    const roles: Array<Role | undefined> = [
      'SUPER',
      'MANAGER',
      'PDP',
      'USER',
      undefined,
    ]
    expect(roles.map(canAdminDeleteComments)).toEqual([
      true,
      true,
      false,
      false,
      false,
    ])
  })
})

describe('canEditOwnComment', () => {
  it('allows only the author', () => {
    expect(canEditOwnComment('u1', 'u1')).toBe(true)
    expect(canEditOwnComment('u1', 'u2')).toBe(false)
    expect(canEditOwnComment(undefined, 'u1')).toBe(false)
  })
})

describe('canDeleteComment', () => {
  it('lets admins delete even with replies; authors only without replies', () => {
    expect(canDeleteComment('SUPER', 'other', 'author', true)).toBe(true)
    expect(canDeleteComment('USER', 'author', 'author', false)).toBe(true)
    expect(canDeleteComment('USER', 'author', 'author', true)).toBe(false)
    expect(canDeleteComment('USER', 'other', 'author', false)).toBe(false)
  })
})
