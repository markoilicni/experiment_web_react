import type { Role } from '@/shared/auth/types'

/**
 * Whether this role may set `needsContentUpdate` and `contentUpdateNote` in the UI.
 * Matches the API: SUPER and MANAGER only.
 * @param role - Signed-in role, or missing before the session loads.
 * @returns True for SUPER and MANAGER.
 */
export function canWriteTopicContentFlags(role: Role | undefined): boolean {
  return role === 'SUPER' || role === 'MANAGER'
}
