import Typography from '@mui/material/Typography'

/**
 * Slot reserved for a later quiz link on topic content views.
 * @returns A short note that quizzes are not wired yet.
 */
export function TopicQuizPlaceholder() {
  return (
    <Typography variant="body2" color="text.secondary">
      Quiz links coming later.
    </Typography>
  )
}
