import type { Role } from '@/shared/auth/types'

/**
 * Whether this role may soft-delete any comment (admin delete with subtree hide).
 * @param role - Signed-in role, or missing before the session loads.
 * @returns True for SUPER and MANAGER.
 */
export function canAdminDeleteComments(role: Role | undefined): boolean {
  return role === 'SUPER' || role === 'MANAGER'
}

/**
 * Whether the signed-in user may edit this comment's body.
 * @param sessionUserId - Signed-in user id.
 * @param authorId - Comment author id.
 * @returns True when the session user is the author.
 */
export function canEditOwnComment(
  sessionUserId: string | undefined,
  authorId: string,
): boolean {
  return Boolean(sessionUserId && sessionUserId === authorId)
}

/**
 * Whether the signed-in user may soft-delete this comment in the UI.
 * Authors may delete only when there are no live replies; admins may always.
 * @param role - Signed-in role.
 * @param sessionUserId - Signed-in user id.
 * @param authorId - Comment author id.
 * @param hasReplies - True when this node still has child replies in the tree.
 * @returns True when a delete control should be offered.
 */
export function canDeleteComment(
  role: Role | undefined,
  sessionUserId: string | undefined,
  authorId: string,
  hasReplies: boolean,
): boolean {
  if (canAdminDeleteComments(role)) {
    return true
  }
  if (!canEditOwnComment(sessionUserId, authorId)) {
    return false
  }
  return !hasReplies
}
