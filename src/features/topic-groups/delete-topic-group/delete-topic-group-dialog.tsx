import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useDeleteTopicGroup } from '@/features/topic-groups/use-topic-group-mutations'
import type { TopicGroup } from '@/features/topic-groups/topic-groups-types'
import { ApiError } from '@/shared/api/errors'

type DeleteTopicGroupDialogProps = {
  /** Group being deleted. Null closes the dialog. */
  topicGroup: TopicGroup | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Confirms deleting a topic group. Surfaces API 409 when topics or links remain.
 * @param props - The selected group and close handler.
 * @returns The delete dialog.
 */
export function DeleteTopicGroupDialog({
  topicGroup,
  onClose,
}: DeleteTopicGroupDialogProps) {
  // True while a row is selected for delete.
  const open = topicGroup !== null
  // Message from the API when delete fails.
  const [formError, setFormError] = useState<string | null>(null)
  const mutation = useDeleteTopicGroup()

  /** Clears the error and asks the API to delete. */
  function onConfirm() {
    if (!topicGroup) {
      return
    }
    setFormError(null)
    mutation.mutate(topicGroup.id, {
      onSuccess: () => onClose(),
      onError: (error) => {
        setFormError(
          error instanceof ApiError
            ? error.message
            : 'Unable to delete the topic group',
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
      <DialogTitle>Delete topic group</DialogTitle>
      <DialogContent>
        {formError ? <Alert severity="error">{formError}</Alert> : null}
        {topicGroup ? (
          <Typography component="p">
            Delete <strong>{topicGroup.name}</strong>? This fails while topics
            exist or the group is still linked to disciplines.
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
          disabled={!topicGroup || mutation.isPending}
          onClick={onConfirm}
        >
          {mutation.isPending ? 'Deleting…' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
