import Typography from '@mui/material/Typography'
import { LoginForm } from '@/features/auth/login-form'

/**
 * Public sign-in route entry.
 * @returns The page title and login form.
 */
export function LoginPage() {
  return (
    <>
      <Typography variant="h5" component="h1" sx={{ mb: 2 }}>
        Sign in
      </Typography>
      <LoginForm />
    </>
  )
}
