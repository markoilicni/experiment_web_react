import type { SessionUser } from '@/shared/auth/types'

/**
 * Whether a public catalog page should keep the signed-in app shell.
 * Temporary-password sessions stay on the light public bar until the password is replaced.
 * @param user - Signed-in person, or null when logged out.
 * @returns True when the full app chrome should wrap the catalog page.
 */
export function usesAppShellOnCatalog(user: SessionUser | null): boolean {
  return Boolean(user && !user.mustChangePassword)
}
