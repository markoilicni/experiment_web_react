import type { User } from '@/features/users/users-types'
import type { SessionUser } from '@/shared/auth/types'

/** Caller fields needed to decide the disciplines manage action. */
export type DisciplineManageCaller = Pick<SessionUser, 'id' | 'role'>

/**
 * Whether the signed-in person may open manage-disciplines for this user.
 * SUPER: anyone. MANAGER: self or manager tree. PDP: self or users with their pdpId.
 * USER: never.
 * @param caller - Signed-in person, or missing before the session loads.
 * @param target - User row being considered.
 * @param managerTreeIds - Descendant ids for a manager caller.
 * @returns True when the Disciplines action should be shown.
 */
export function canManageUserDisciplines(
  caller: DisciplineManageCaller | null | undefined,
  target: User,
  managerTreeIds: ReadonlySet<string> = new Set(),
): boolean {
  if (!caller) {
    return false
  }
  if (caller.role === 'SUPER') {
    return true
  }
  if (caller.role === 'MANAGER') {
    return caller.id === target.id || managerTreeIds.has(target.id)
  }
  if (caller.role === 'PDP') {
    return caller.id === target.id || target.pdpId === caller.id
  }
  return false
}
