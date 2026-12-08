import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import { AssociateDisciplineEntry } from '@/features/home/associate-discipline-entry'
import { useUserDisciplinesQuery } from '@/features/user-disciplines'

/**
 * Lists the signed-in user's disciplines with main first and marked.
 * Rows link to the skill-view route, not discipline CRUD.
 * @returns The my-disciplines block.
 */
export function MyDisciplinesSection() {
  // Signed-in person whose assignments are listed.
  const sessionUser = useSessionStore((state) => state.user)
  // Assignments for the signed-in user.
  const assignmentsQuery = useUserDisciplinesQuery(sessionUser?.id ?? '')

  if (!sessionUser) {
    return null
  }

  // Rows already ordered main-first by the API.
  const rows = assignmentsQuery.data ?? []

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="h5" component="h2">
          My disciplines
        </Typography>
        <AssociateDisciplineEntry />
      </div>
      {assignmentsQuery.isLoading ? (
        <div className="flex justify-center py-4">
          <CircularProgress size={24} />
        </div>
      ) : null}
      {assignmentsQuery.isError ? (
        <Typography component="p" color="error">
          {assignmentsQuery.error instanceof Error
            ? assignmentsQuery.error.message
            : 'Failed to load disciplines'}
        </Typography>
      ) : null}
      {!assignmentsQuery.isLoading && rows.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No disciplines associated yet.
        </Typography>
      ) : (
        <ul className="flex flex-col gap-2">
          {rows.map((row) => (
            <li key={row.id} className="text-sm">
              <Typography
                component={Link}
                to={`/my/disciplines/${row.disciplineId}`}
                sx={{ color: 'primary.main', textDecoration: 'none' }}
              >
                {row.discipline.name}
              </Typography>
              {row.isMain ? (
                <Typography
                  component="span"
                  variant="body2"
                  color="text.secondary"
                  sx={{ ml: 1 }}
                >
                  Main
                </Typography>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
