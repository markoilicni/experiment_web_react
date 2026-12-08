import type { Role } from '@/shared/auth/types'

/**
 * Whether this role may associate more disciplines on the home page.
 * Matches issue #50: SUPER and MANAGER only; PDP and USER do not self-assign.
 * @param role - Signed-in role, or missing before the session loads.
 * @returns True for SUPER and MANAGER.
 */
export function canAssociateOwnDisciplines(role: Role | undefined): boolean {
  return role === 'SUPER' || role === 'MANAGER'
}
