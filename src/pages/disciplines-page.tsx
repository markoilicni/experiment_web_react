import Typography from '@mui/material/Typography'

/**
 * Disciplines entry route linked from Manage / View.
 * Catalog CRUD for this screen lives on separate issues.
 * @returns A thin placeholder so the menu destination resolves.
 */
export function DisciplinesPage() {
  return (
    <div className="flex flex-col gap-2">
      <Typography variant="h4" component="h1">
        Disciplines
      </Typography>
      <Typography component="p" color="text.secondary">
        Discipline administration will land here. Topic groups stay reachable
        from a discipline, not from the top menu.
      </Typography>
    </div>
  )
}
