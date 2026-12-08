import { z } from 'zod'

/** Minimum password length enforced by `POST /api/v1/users/me/password`. */
export const MIN_PASSWORD_LENGTH = 4

/**
 * Checks the forced change-password form.
 * Both fields must meet the API minimum and match each other.
 */
export const changePasswordSchema = z
  .object({
    password: z
      .string()
      .min(
        MIN_PASSWORD_LENGTH,
        `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
      ),
    passwordConfirmation: z
      .string()
      .min(
        MIN_PASSWORD_LENGTH,
        `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
      ),
  })
  .superRefine((values, ctx) => {
    if (values.password !== values.passwordConfirmation) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['passwordConfirmation'],
        message: 'Passwords must match',
      })
    }
  })

/** Values collected by the change-password form. */
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>
