import Typography from '@mui/material/Typography'
import { ChangePasswordForm } from '@/features/auth/change-password'

/**
 * Forced password screen shown while `mustChangePassword` is true.
 * @returns The page title and change-password form.
 */
export function ChangePasswordPage() {
  return (
    <>
      <Typography variant="h5" component="h1" sx={{ mb: 2 }}>
        Change password
      </Typography>
      <ChangePasswordForm />
    </>
  )
}
