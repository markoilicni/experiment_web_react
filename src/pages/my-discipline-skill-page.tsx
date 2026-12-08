import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { Link, useParams } from 'react-router'
import { useDisciplineQuery } from '@/features/disciplines'

/**
 * Placeholder skill / progress view for one of the signed-in user's disciplines.
 * Accordion check UI lands on a later issue.
 * @returns The nested my-discipline stub.
 */
export function MyDisciplineSkillPage() {
  // Discipline id from `/my/disciplines/:disciplineId`.
  const { disciplineId = '' } = useParams()
  // Discipline name for the heading when the detail loads.
  const disciplineQuery = useDisciplineQuery(disciplineId)

  if (disciplineQuery.isLoading) {
    return (
      <div className="flex justify-center py-8">
        <CircularProgress />
      </div>
    )
  }

  if (disciplineQuery.isError || !disciplineQuery.data) {
    return (
      <Typography component="p" color="error">
        {disciplineQuery.error instanceof Error
          ? disciplineQuery.error.message
          : 'Discipline not found'}
      </Typography>
    )
  }

  // Loaded discipline for the page title.
  const discipline = disciplineQuery.data

  return (
    <div className="flex flex-col gap-3">
      <Typography
        variant="body2"
        component={Link}
        to="/"
        sx={{ color: 'text.secondary', textDecoration: 'none' }}
      >
        ← Home
      </Typography>
      <Typography variant="h4" component="h1">
        {discipline.name}
      </Typography>
      <Typography component="p" color="text.secondary">
        Skill progress for this discipline will land here. This is not the
        discipline admin page.
      </Typography>
    </div>
  )
}
