import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import type { Discipline } from '@/features/disciplines/disciplines-types'

type ViewDisciplineDialogProps = {
  /** Discipline whose fields are shown. Null closes the dialog. */
  discipline: Discipline | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Read-only dialog of a discipline's basic fields.
 * @param props - The discipline to show and close handler.
 * @returns The view dialog.
 */
export function ViewDisciplineDialog({
  discipline,
  onClose,
}: ViewDisciplineDialogProps) {
  // True while a row is selected for viewing.
  const open = discipline !== null

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Discipline</DialogTitle>
      <DialogContent>
        {discipline ? (
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-2 text-sm">
            <dt className="font-medium text-slate-600">Name</dt>
            <dd>{discipline.name}</dd>
            <dt className="font-medium text-slate-600">Description</dt>
            <dd>{discipline.description}</dd>
          </dl>
        ) : null}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
