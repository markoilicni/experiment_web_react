import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useDeleteDiscipline } from '@/features/disciplines/use-discipline-mutations'
import type { Discipline } from '@/features/disciplines/disciplines-types'
import { ApiError } from '@/shared/api/errors'

type DeleteDisciplineDialogProps = {
  /** Discipline being deleted. Null closes the dialog. */
  discipline: Discipline | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Confirms deleting a discipline. Surfaces API 409 when links or users remain.
 * @param props - The selected discipline and close handler.
 * @returns The delete dialog.
 */
export function DeleteDisciplineDialog({
  discipline,
  onClose,
}: DeleteDisciplineDialogProps) {
  // True while a row is selected for delete.
  const open = discipline !== null
  // Message from the API when delete fails.
  const [formError, setFormError] = useState<string | null>(null)
  const mutation = useDeleteDiscipline()

  /** Clears the error and asks the API to delete. */
  function onConfirm() {
    if (!discipline) {
      return
    }
    setFormError(null)
    mutation.mutate(discipline.id, {
      onSuccess: () => onClose(),
      onError: (error) => {
        setFormError(
          error instanceof ApiError
            ? error.message
            : 'Unable to delete the discipline',
        )
      },
    })
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        transition: {
          onExited: () => setFormError(null),
        },
      }}
    >
      <DialogTitle>Delete discipline</DialogTitle>
      <DialogContent>
        {formError ? <Alert severity="error">{formError}</Alert> : null}
        {discipline ? (
          <Typography component="p">
            Delete <strong>{discipline.name}</strong>? This fails while users
            are assigned or topic groups are still linked.
          </Typography>
        ) : null}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={mutation.isPending}>
          Cancel
        </Button>
        <Button
          variant="contained"
          color="error"
          disabled={!discipline || mutation.isPending}
          onClick={onConfirm}
        >
          {mutation.isPending ? 'Deleting…' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
