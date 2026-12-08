import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useDeleteTopic } from '@/features/topics/use-topic-mutations'
import type { Topic } from '@/features/topics/topics-types'
import { ApiError } from '@/shared/api/errors'

type DeleteTopicDialogProps = {
  /** Catalog group shown on the page. */
  topicGroupId: string
  /** Topic being deleted. Null closes the dialog. */
  topic: Topic | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Confirms deleting a topic and surfaces API errors.
 * @param props - The selected topic, its group, and close handler.
 * @returns The delete dialog.
 */
export function DeleteTopicDialog({
  topicGroupId,
  topic,
  onClose,
}: DeleteTopicDialogProps) {
  // True while a row is selected for delete.
  const open = topic !== null
  // Message from the API when delete fails.
  const [formError, setFormError] = useState<string | null>(null)
  const mutation = useDeleteTopic(topicGroupId)

  /** Clears the error and asks the API to delete. */
  function onConfirm() {
    if (!topic) {
      return
    }
    setFormError(null)
    mutation.mutate(topic.id, {
      onSuccess: () => onClose(),
      onError: (error) => {
        setFormError(
          error instanceof ApiError
            ? error.message
            : 'Unable to delete the topic',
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
      <DialogTitle>Delete topic</DialogTitle>
      <DialogContent>
        {formError ? <Alert severity="error">{formError}</Alert> : null}
        {topic ? (
          <Typography component="p">
            Delete <strong>{topic.name}</strong>? Editing a shared topic
            affects every discipline that links this group; delete removes it
            from the catalog.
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
          disabled={!topic || mutation.isPending}
          onClick={onConfirm}
        >
          {mutation.isPending ? 'Deleting…' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
