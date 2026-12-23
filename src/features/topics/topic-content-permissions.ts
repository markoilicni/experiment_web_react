import type { Role } from '@/shared/auth/types'

/**
 * Whether this role may edit topic lesson content in the admin UI.
 * Matches API catalog writers: SUPER, and PDP for assigned groups.
 * @param role - Signed-in role, or missing before the session loads.
 * @returns True for SUPER and PDP.
 */
export function canWriteTopicContent(role: Role | undefined): boolean {
  return role === 'SUPER' || role === 'PDP'
}
