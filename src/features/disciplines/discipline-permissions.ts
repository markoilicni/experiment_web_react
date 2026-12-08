import type { Role } from '@/shared/auth/types'

/**
 * Whether this role may create, edit, or delete disciplines.
 * Matches the API: only SUPER writes the catalog.
 * @param role - Signed-in role, or missing before the session loads.
 * @returns True for SUPER.
 */
export function canWriteDisciplines(role: Role | undefined): boolean {
  return role === 'SUPER'
}
