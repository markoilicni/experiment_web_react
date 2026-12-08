import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useUnlinkTopicGroup } from '@/features/disciplines/curriculum/use-curriculum-mutations'
import type { DisciplineTopicGroupLink } from '@/features/disciplines/curriculum/curriculum-types'
import { ApiError } from '@/shared/api/errors'

type UnlinkDialogProps = {
  /** Discipline that owns the link. */
  disciplineId: string
  /** Link being removed. Null closes the dialog. */
  link: DisciplineTopicGroupLink | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Confirms unlinking a shared topic group from a discipline.
 * @param props - Discipline id, selected link, and close handler.
 * @returns The unlink dialog.
 */
export function UnlinkDialog({
  disciplineId,
  link,
  onClose,
}: UnlinkDialogProps) {
  // True while a link is selected for unlink.
  const open = link !== null
  // Message from the API when unlink fails.
  const [formError, setFormError] = useState<string | null>(null)
  const mutation = useUnlinkTopicGroup()

  /** Clears the error and asks the API to unlink. */
  function onConfirm() {
    if (!link) {
      return
    }
    setFormError(null)
    mutation.mutate(
      { disciplineId, topicGroupId: link.topicGroupId },
      {
        onSuccess: () => onClose(),
        onError: (error) => {
          setFormError(
            error instanceof ApiError
              ? error.message
              : 'Unable to unlink the topic group',
          )
        },
      },
    )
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
      <DialogTitle>Unlink topic group</DialogTitle>
      <DialogContent>
        {formError ? <Alert severity="error">{formError}</Alert> : null}
        {link ? (
          <Typography component="p">
            Unlink <strong>{link.topicGroup.name}</strong> from this discipline?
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
          disabled={!link || mutation.isPending}
          onClick={onConfirm}
        >
          {mutation.isPending ? 'Unlinking…' : 'Unlink'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
