import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'

type TemporaryPasswordNoticeProps = {
  /** Temporary password to show and copy. */
  password: string
  /** Closes the host dialog or clears the issued value. */
  onClose: () => void
  /** Explains when the password appears. Defaults to the create-user copy. */
  message?: string
}

/** Default alert used after create and after a super user issues a new password. */
const DEFAULT_MESSAGE =
  'This password is shown once. Share it with the person now. A super user can open it later while they still have to change it.'

/**
 * Shows a temporary password with copy support.
 * Closing drops the value from the parent. The field stays selectable if copy fails.
 * @param props - The password, close handler, and optional alert text.
 * @returns The one-time password field and actions.
 */
export function TemporaryPasswordNotice({
  password,
  onClose,
  message = DEFAULT_MESSAGE,
}: TemporaryPasswordNoticeProps) {
  // True after the password was written to the clipboard.
  const [copied, setCopied] = useState(false)
  // Set when the browser refuses the clipboard write. The field stays selectable.
  const [copyError, setCopyError] = useState<string | null>(null)

  /**
   * Copies the temporary password so it can be shared outside the app.
   * A failed clipboard write leaves the field selectable.
   */
  async function onCopy() {
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setCopyError(null)
    } catch {
      setCopied(false)
      setCopyError('Select the password and copy it')
    }
  }

  return (
    <div className="flex flex-col gap-3 pt-1">
      <Alert severity="success">{message}</Alert>
      <TextField
        label="Temporary password"
        value={password}
        helperText={copyError ?? ' '}
        error={Boolean(copyError)}
        slotProps={{ input: { readOnly: true } }}
      />
      <div className="flex justify-end gap-2">
        <Button type="button" onClick={() => void onCopy()}>
          {copied ? 'Copied' : 'Copy'}
        </Button>
        <Button type="button" variant="contained" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  )
}
