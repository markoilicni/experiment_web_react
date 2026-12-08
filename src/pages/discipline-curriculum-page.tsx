import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { Link, useParams } from 'react-router'
import { useDisciplineQuery } from '@/features/disciplines'

/**
 * Placeholder for curriculum links until that admin UI lands.
 * Keeps the discipline → topic-groups route reachable from the catalog.
 * @returns The nested curriculum stub for one discipline.
 */
export function DisciplineCurriculumPage() {
  // Discipline id from `/disciplines/:disciplineId/topic-groups`.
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
      <Typography variant="body2" component={Link} to="/disciplines">
        ← Disciplines
      </Typography>
      <Typography variant="h4" component="h1">
        {discipline.name} curriculum
      </Typography>
      <Typography component="p" color="text.secondary">
        Linking shared topic groups to this discipline will land here. The
        shared catalog stays under Topic groups.
      </Typography>
    </div>
  )
}
