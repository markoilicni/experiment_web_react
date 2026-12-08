import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useDeleteComment } from '@/features/comments/use-comment-mutations'
import type { Comment } from '@/features/comments/comments-types'
import { ApiError } from '@/shared/api/errors'

type DeleteCommentDialogProps = {
  /** Comment being deleted. Null closes the dialog. */
  comment: Comment | null
  /** True when this delete will hide the whole subtree (admin). */
  adminDelete: boolean
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Confirms soft-deleting a comment and surfaces API conflicts.
 * @param props - Selected comment, admin flag, and close handler.
 * @returns The delete dialog.
 */
export function DeleteCommentDialog({
  comment,
  adminDelete,
  onClose,
}: DeleteCommentDialogProps) {
  // True while a comment is selected for delete.
  const open = comment !== null
  // Message from the API when delete fails (for example 409 with replies).
  const [formError, setFormError] = useState<string | null>(null)
  const mutation = useDeleteComment()

  /** Clears the error and asks the API to soft-delete. */
  function onConfirm() {
    if (!comment) {
      return
    }
    setFormError(null)
    mutation.mutate(
      {
        id: comment.id,
        entityType: comment.entityType,
        entityId: comment.entityId,
      },
      {
        onSuccess: () => onClose(),
        onError: (error) => {
          setFormError(
            error instanceof ApiError
              ? error.message
              : 'Unable to delete the comment',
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
      <DialogTitle>Delete comment</DialogTitle>
      <DialogContent>
        {formError ? <Alert severity="error">{formError}</Alert> : null}
        {comment ? (
          <Typography component="p">
            {adminDelete
              ? 'Delete this comment and hide its replies from the thread?'
              : 'Delete your comment? This only works when it has no replies.'}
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
          disabled={!comment || mutation.isPending}
          onClick={onConfirm}
        >
          {mutation.isPending ? 'Deleting…' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
