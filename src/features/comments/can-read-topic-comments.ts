import type { SessionUser } from '@/shared/auth/types'

/**
 * Whether the comments thread may load on a public topic page.
 * Anonymous visitors see a sign-in prompt instead of the thread.
 * @param user - Signed-in person, or null when logged out.
 * @returns True when the visitor is logged in.
 */
export function canReadTopicComments(user: SessionUser | null): boolean {
  return Boolean(user)
}
