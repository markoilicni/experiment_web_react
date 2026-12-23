import { describe, expect, it } from 'vitest'
import { usesAppShellOnCatalog } from '@/app/uses-app-shell-on-catalog'
import type { SessionUser } from '@/shared/auth/types'

/** Signed-in SUPER used as the base session in these cases. */
const signedIn: SessionUser = {
  id: 'u1',
  username: 'superadmin',
  name: 'Super Admin',
  role: 'SUPER',
  mustChangePassword: false,
}

describe('usesAppShellOnCatalog', () => {
  it('keeps the app shell only after a finished login', () => {
    expect(usesAppShellOnCatalog(null)).toBe(false)
    expect(
      usesAppShellOnCatalog({ ...signedIn, mustChangePassword: true }),
    ).toBe(false)
    expect(usesAppShellOnCatalog(signedIn)).toBe(true)
  })
})
