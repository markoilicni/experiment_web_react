import type { Role } from '@/shared/auth/types'

/**
 * Whether this role may create, edit, or delete catalog topics in the UI.
 * Phase-1 admin writes stay SUPER-only; PDP catalog writes are a later CR.
 * @param role - Signed-in role, or missing before the session loads.
 * @returns True for SUPER.
 */
export function canWriteTopics(role: Role | undefined): boolean {
  return role === 'SUPER'
}
