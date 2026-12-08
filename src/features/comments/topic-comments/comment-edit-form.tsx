import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { ApiError } from '@/shared/api/errors'

type CommentEditFormProps = {
  /** Current comment body shown when editing starts. */
  initialBody: string
  /** Leaves edit mode without saving. */
  onCancel: () => void
  /**
   * Saves the new body. Rejects with an error the form can show.
   * @param body - Trimmed non-empty comment text.
   */
  onSubmit: (body: string) => Promise<void>
}

/**
 * Inline editor for the author's own comment body.
 * @param props - Initial body and save/cancel handlers.
 * @returns The edit form.
 */
export function CommentEditForm({
  initialBody,
  onCancel,
  onSubmit,
}: CommentEditFormProps) {
  // Draft text while editing.
  const [body, setBody] = useState(initialBody)
  // API or unexpected error shown above the field.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)

  /** Validates and saves the edited body. */
  async function handleSubmit() {
    // Trimmed body used for validation and the request.
    const trimmed = body.trim()
    if (trimmed.length === 0) {
      setFormError('Comment body is required')
      return
    }
    setFormError(null)
    setPending(true)
    try {
      await onSubmit(trimmed)
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Unable to update the comment',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {formError ? <Alert severity="error">{formError}</Alert> : null}
      <TextField
        label="Edit comment"
        multiline
        minRows={2}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        disabled={pending}
      />
      <div className="flex justify-end gap-2">
        <Button type="button" onClick={onCancel} disabled={pending}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="contained"
          disabled={pending}
          onClick={() => void handleSubmit()}
        >
          {pending ? 'Saving…' : 'Save'}
        </Button>
      </div>
    </div>
  )
}
