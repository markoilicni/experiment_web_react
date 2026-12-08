import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { Link, useParams } from 'react-router'
import { useDisciplineQuery } from '@/features/disciplines'
import { DisciplineSkillAccordion } from '@/features/user-topics'

/**
 * Skill / progress view for one of the signed-in user's disciplines.
 * Accordion of effective linked topics with check/uncheck; not admin CRUD.
 * @returns The `/my/disciplines/:disciplineId` screen.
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
    <div className="flex flex-col gap-4">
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
        Check the skills you have for the topic groups linked to this
        discipline.
      </Typography>
      <DisciplineSkillAccordion disciplineId={disciplineId} />
    </div>
  )
}
