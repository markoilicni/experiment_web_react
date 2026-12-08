import type { Role } from '@/shared/auth/types'

/**
 * Whether the signed-in role may change a subject's topic skills in the UI.
 * SUPER and MANAGER always may. The subject may when the assignment is unlocked.
 * @param role - Signed-in role, or missing before the session loads.
 * @param subjectUserId - User id whose skills are shown.
 * @param sessionUserId - Signed-in user id.
 * @param assignmentLocked - True when this discipline assignment is locked.
 * @returns True when checkboxes should accept writes.
 */
export function canWriteUserTopic(
  role: Role | undefined,
  subjectUserId: string,
  sessionUserId: string | undefined,
  assignmentLocked: boolean,
): boolean {
  if (role === 'SUPER' || role === 'MANAGER') {
    return true
  }
  if (!sessionUserId || sessionUserId !== subjectUserId) {
    return false
  }
  return !assignmentLocked
}
