import { describe, expect, it } from 'vitest'
import {
  MIN_PASSWORD_LENGTH,
  changePasswordSchema,
} from '@/features/auth/change-password/change-password-schema'

/**
 * Builds form values for schema cases.
 * @param overrides - Fields that differ from a valid pair.
 * @returns Values ready for `safeParse`.
 */
function formValues(
  overrides: Partial<{ password: string; passwordConfirmation: string }> = {},
) {
  return {
    password: 'abcd',
    passwordConfirmation: 'abcd',
    ...overrides,
  }
}

describe('changePasswordSchema', () => {
  it('accepts matching passwords at the API minimum length', () => {
    expect(changePasswordSchema.safeParse(formValues()).success).toBe(true)
  })

  it('rejects a password shorter than the API minimum', () => {
    // One character under the shared API minimum.
    const short = 'a'.repeat(MIN_PASSWORD_LENGTH - 1)
    // Result for a short password with a matching confirmation.
    const result = changePasswordSchema.safeParse(
      formValues({ password: short, passwordConfirmation: short }),
    )
    expect(result.success).toBe(false)
  })

  it('rejects when the confirmation does not match', () => {
    // Result when only the confirmation differs.
    const result = changePasswordSchema.safeParse(
      formValues({ passwordConfirmation: 'other' }),
    )
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(['passwordConfirmation'])
    }
  })
})
