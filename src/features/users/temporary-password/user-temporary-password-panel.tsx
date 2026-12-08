import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { ApiError } from '@/shared/api/errors'
import { TemporaryPasswordNotice } from '@/features/users/create-user/temporary-password-notice'
import {
  useIssueTemporaryPassword,
  useTemporaryPasswordQuery,
} from '@/features/users/use-temporary-password'

type UserTemporaryPasswordPanelProps = {
  /** User whose temporary password a super user can reveal or replace. */
  userId: string
}

/**
 * Super-user controls for a person who still must change their password.
 * Reveal loads the current temporary password. Issue creates a new one and
 * shows it once. After the person sets their own password, this panel is gone.
 * @param props - The user id to operate on.
 * @returns Reveal and issue controls, or the password notice.
 */
export function UserTemporaryPasswordPanel({
  userId,
}: UserTemporaryPasswordPanelProps) {
  // True only while the reveal query should run.
  const [revealing, setRevealing] = useState(false)
  // Password returned once by issue. Cleared when the notice closes.
  const [issuedPassword, setIssuedPassword] = useState<string | null>(null)
  // Error from reveal or issue that is not already in the notice.
  const [actionError, setActionError] = useState<string | null>(null)

  // Current temporary password while reveal is open.
  const revealQuery = useTemporaryPasswordQuery(userId, revealing)
  // Creates a new temporary password and refreshes user lists.
  const issueMutation = useIssueTemporaryPassword()

  // Password currently shown: issued value wins; reveal data only while reveal is open.
  const shownPassword =
    issuedPassword ??
    (revealing ? (revealQuery.data?.temporaryPassword ?? null) : null)

  /** Hides the password notice and stops an open reveal. */
  function clearShownPassword() {
    setIssuedPassword(null)
    setRevealing(false)
    setActionError(null)
  }

  /** Starts the reveal query for the current temporary password. */
  function onReveal() {
    setActionError(null)
    setRevealing(true)
  }

  /**
   * Maps an issue failure into the panel error alert.
   * @param error - Unknown rejection from the mutation.
   */
  function onIssueError(error: unknown) {
    if (error instanceof ApiError) {
      setActionError(error.message)
      return
    }
    setActionError('Unable to issue a temporary password')
  }

  /** Issues a new temporary password and shows it once. */
  function onIssue() {
    setActionError(null)
    issueMutation.mutate(userId, {
      onSuccess: (result) => {
        setRevealing(false)
        setIssuedPassword(result.temporaryPassword)
      },
      onError: onIssueError,
    })
  }

  if (shownPassword) {
    return (
      <TemporaryPasswordNotice
        password={shownPassword}
        message={
          issuedPassword
            ? 'This new temporary password is shown once. Share it now. You can reveal it again until they replace it.'
            : 'This is the current temporary password. Share it outside the app. It stays readable until they replace it.'
        }
        onClose={clearShownPassword}
      />
    )
  }

  // Message for a failed reveal request.
  const revealError =
    revealQuery.error instanceof ApiError
      ? revealQuery.error.message
      : 'Unable to reveal the temporary password'

  return (
    <div className="flex flex-col gap-3 border-t border-slate-200 pt-3">
      <Typography variant="subtitle2" component="h3">
        Temporary password
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Reveal the current password, or issue a new one to share outside the
        app.
      </Typography>
      {actionError ? <Alert severity="error">{actionError}</Alert> : null}
      {revealQuery.isError ? (
        <Alert severity="error">{revealError}</Alert>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outlined"
          disabled={revealing && revealQuery.isFetching}
          onClick={onReveal}
        >
          {revealing && revealQuery.isFetching ? (
            <CircularProgress size={18} />
          ) : (
            'Reveal'
          )}
        </Button>
        <Button
          type="button"
          variant="contained"
          disabled={issueMutation.isPending}
          onClick={onIssue}
        >
          {issueMutation.isPending ? 'Issuing…' : 'Issue new'}
        </Button>
      </div>
    </div>
  )
}
