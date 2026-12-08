import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { ApiError } from '@/shared/api/errors'

type CommentComposerProps = {
  /** Idle label on the submit button. */
  submitLabel: string
  /** Called to cancel reply mode; omitted for the top-level composer. */
  onCancel?: () => void
  /**
   * Posts the body. Rejects with an error the composer can show.
   * @param body - Trimmed non-empty comment text.
   */
  onSubmit: (body: string) => Promise<void>
}

/**
 * Small body field for a new top-level comment or a reply.
 * @param props - Submit handler and optional cancel.
 * @returns The composer controls.
 */
export function CommentComposer({
  submitLabel,
  onCancel,
  onSubmit,
}: CommentComposerProps) {
  // Draft text in the field.
  const [body, setBody] = useState('')
  // API or unexpected error shown above the field.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)

  /**
   * Validates a non-blank body, then posts and clears the field on success.
   */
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
      setBody('')
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Unable to post the comment',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {formError ? <Alert severity="error">{formError}</Alert> : null}
      <TextField
        label="Comment"
        multiline
        minRows={2}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        disabled={pending}
      />
      <div className="flex justify-end gap-2">
        {onCancel ? (
          <Button type="button" onClick={onCancel} disabled={pending}>
            Cancel
          </Button>
        ) : null}
        <Button
          type="button"
          variant="contained"
          disabled={pending}
          onClick={() => void handleSubmit()}
        >
          {pending ? 'Posting…' : submitLabel}
        </Button>
      </div>
    </div>
  )
}
