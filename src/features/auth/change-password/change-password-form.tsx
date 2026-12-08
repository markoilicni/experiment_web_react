import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { ApiError } from '@/shared/api/errors'
import { queryClient } from '@/shared/api/query-client'
import { logoutRequest } from '@/features/auth/auth-api'
import {
  changePasswordSchema,
  type ChangePasswordValues,
} from '@/features/auth/change-password/change-password-schema'
import { useSessionStore } from '@/features/auth/session-store'
import { useChangeOwnPassword } from '@/features/users'

/**
 * Form that replaces a temporary password for the signed-in user.
 * On success the session flag clears and the rest of the app opens.
 * @returns The new-password fields and submit control.
 */
export function ChangePasswordForm() {
  // Sends the browser to home after the temporary password is replaced.
  const navigate = useNavigate()
  // Clears `mustChangePassword` locally; the API does not return a new session.
  const markPasswordChanged = useSessionStore(
    (state) => state.markPasswordChanged,
  )
  // Ends the session when the person leaves without changing the password.
  const clearSession = useSessionStore((state) => state.clearSession)
  // API error message shown above the fields.
  const [formError, setFormError] = useState<string | null>(null)
  // True while logout is in flight.
  const [loggingOut, setLoggingOut] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { password: '', passwordConfirmation: '' },
  })

  // Posts the new password; invalidates user lists so SUPER views refresh.
  const mutation = useChangeOwnPassword()

  /**
   * Signs out without changing the password so the person can leave this screen.
   */
  async function onLogout() {
    setLoggingOut(true)
    try {
      await logoutRequest()
    } catch {
      // Discarding the client session is the real logout effect.
    }
    clearSession()
    queryClient.clear()
    navigate('/login', { replace: true })
  }

  /**
   * Maps a change-password failure into the form error alert.
   * @param error - Unknown rejection from the mutation.
   */
  function onSaveError(error: unknown) {
    if (error instanceof ApiError) {
      setFormError(error.message)
      return
    }
    setFormError('Unable to change password')
  }

  /**
   * Submits the new password, then opens the rest of the app.
   * @param values - Matching password fields from the form.
   */
  function onSave(values: ChangePasswordValues) {
    setFormError(null)
    mutation.mutate(values, {
      onSuccess: () => {
        markPasswordChanged()
        navigate('/', { replace: true })
      },
      onError: onSaveError,
    })
  }

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(onSave)}
      noValidate
    >
      <Alert severity="info">
        Choose a new password before using the rest of the app. You are already
        signed in, so the temporary password is not asked again.
      </Alert>
      {formError ? <Alert severity="error">{formError}</Alert> : null}
      <TextField
        label="New password"
        type="password"
        autoComplete="new-password"
        error={Boolean(errors.password)}
        helperText={errors.password?.message}
        slotProps={{ htmlInput: register('password') }}
      />
      <TextField
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        error={Boolean(errors.passwordConfirmation)}
        helperText={errors.passwordConfirmation?.message}
        slotProps={{ htmlInput: register('passwordConfirmation') }}
      />
      <Button type="submit" variant="contained" disabled={mutation.isPending}>
        {mutation.isPending ? 'Saving…' : 'Save password'}
      </Button>
      <Button
        type="button"
        color="inherit"
        disabled={loggingOut || mutation.isPending}
        onClick={() => void onLogout()}
      >
        {loggingOut ? 'Signing out…' : 'Log out'}
      </Button>
    </form>
  )
}
