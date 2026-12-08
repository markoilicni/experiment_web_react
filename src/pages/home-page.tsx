import Typography from '@mui/material/Typography'
import { useSessionStore } from '@/features/auth/session-store'
import { EditMyDetailsEntry, MyDisciplinesSection } from '@/features/home'

/**
 * Post-login landing page: welcome, optional edit-details, and my disciplines.
 * @returns The `/` home screen.
 */
export function HomePage() {
  // Signed-in person for the welcome title.
  const user = useSessionStore((state) => state.user)
  // Display name with username fallback when name is blank.
  const label = user?.name.trim() || user?.username || ''

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-3">
        <Typography variant="h4" component="h1">
          Welcome, {label}
        </Typography>
        <EditMyDetailsEntry />
      </div>
      <MyDisciplinesSection />
    </div>
  )
}
