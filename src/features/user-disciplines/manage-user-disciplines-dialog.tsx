import AddIcon from '@mui/icons-material/Add'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useDisciplinesQuery } from '@/features/disciplines'
import {
  useAssignUserDiscipline,
  useRemoveUserDiscipline,
  useUpdateUserDiscipline,
  useUserDisciplinesQuery,
} from '@/features/user-disciplines'
import type { User } from '@/features/users/users-types'
import { ApiError } from '@/shared/api/errors'

type ManageUserDisciplinesDialogProps = {
  /** User whose disciplines are managed. Null closes the dialog. */
  user: User | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Dialog to list, add, remove, and set-main disciplines for one user.
 * @param props - Selected user and close handler.
 * @returns The manage-disciplines dialog.
 */
export function ManageUserDisciplinesDialog({
  user,
  onClose,
}: ManageUserDisciplinesDialogProps) {
  // True while a user is selected.
  const open = user !== null
  // Add-discipline subdialog visibility.
  const [addOpen, setAddOpen] = useState(false)
  // Discipline chosen in the add subdialog.
  const [disciplineId, setDisciplineId] = useState('')
  // Error from assign / remove / set-main.
  const [actionError, setActionError] = useState<string | null>(null)

  // Assignments for the selected user.
  const assignmentsQuery = useUserDisciplinesQuery(user?.id ?? '')
  // Full catalog for the add picker.
  const disciplinesQuery = useDisciplinesQuery()
  // Assign mutation.
  const assignMutation = useAssignUserDiscipline()
  // Set-main mutation.
  const updateMutation = useUpdateUserDiscipline()
  // Remove mutation.
  const removeMutation = useRemoveUserDiscipline()

  // Ids already assigned so the picker can hide them.
  const assignedIds = new Set(
    (assignmentsQuery.data ?? []).map((row) => row.disciplineId),
  )
  // Catalog rows still available to add.
  const available = (disciplinesQuery.data ?? []).filter(
    (discipline) => !assignedIds.has(discipline.id),
  )

  /** Opens the add subdialog with a fresh selection. */
  function openAdd() {
    setDisciplineId(available[0]?.id ?? '')
    setActionError(null)
    setAddOpen(true)
  }

  /** Assigns the chosen discipline to the selected user. */
  function onAssign() {
    if (!user || !disciplineId) {
      return
    }
    setActionError(null)
    assignMutation.mutate(
      { userId: user.id, input: { disciplineId } },
      {
        onSuccess: () => setAddOpen(false),
        onError: (error) => {
          setActionError(
            error instanceof ApiError
              ? error.message
              : 'Unable to assign the discipline',
          )
        },
      },
    )
  }

  /**
   * Marks one assignment as main.
   * @param targetDisciplineId - Discipline to promote.
   */
  function onSetMain(targetDisciplineId: string) {
    if (!user) {
      return
    }
    setActionError(null)
    updateMutation.mutate(
      {
        userId: user.id,
        disciplineId: targetDisciplineId,
        input: { isMain: true },
      },
      {
        onError: (error) => {
          setActionError(
            error instanceof ApiError
              ? error.message
              : 'Unable to set the main discipline',
          )
        },
      },
    )
  }

  /**
   * Removes a non-main assignment.
   * @param targetDisciplineId - Discipline to remove.
   */
  function onRemove(targetDisciplineId: string) {
    if (!user) {
      return
    }
    setActionError(null)
    removeMutation.mutate(
      { userId: user.id, disciplineId: targetDisciplineId },
      {
        onError: (error) => {
          setActionError(
            error instanceof ApiError
              ? error.message
              : 'Unable to remove the discipline',
          )
        },
      },
    )
  }

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
        slotProps={{
          transition: {
            onExited: () => {
              setActionError(null)
              setAddOpen(false)
            },
          },
        }}
      >
        <DialogTitle>
          Disciplines{user ? ` — ${user.name}` : ''}
        </DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-3 pt-1">
            {actionError ? <Alert severity="error">{actionError}</Alert> : null}
            <div className="flex justify-end">
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={openAdd}
                disabled={available.length === 0}
              >
                Add discipline
              </Button>
            </div>
            {assignmentsQuery.isLoading ? (
              <div className="flex justify-center py-4">
                <CircularProgress size={24} />
              </div>
            ) : null}
            {assignmentsQuery.isError ? (
              <Typography component="p" color="error">
                {assignmentsQuery.error instanceof Error
                  ? assignmentsQuery.error.message
                  : 'Failed to load disciplines'}
              </Typography>
            ) : null}
            {(assignmentsQuery.data ?? []).length === 0 &&
            !assignmentsQuery.isLoading ? (
              <Typography variant="body2" color="text.secondary">
                No disciplines assigned.
              </Typography>
            ) : (
              <ul className="flex flex-col gap-2">
                {(assignmentsQuery.data ?? []).map((row) => (
                  <li
                    key={row.id}
                    className="flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <span>
                      {row.discipline.name}
                      {row.isMain ? (
                        <span className="ml-2 text-slate-500">Main</span>
                      ) : null}
                    </span>
                    <span className="flex gap-1">
                      {!row.isMain ? (
                        <Button
                          size="small"
                          disabled={updateMutation.isPending}
                          onClick={() => onSetMain(row.disciplineId)}
                        >
                          Set main
                        </Button>
                      ) : null}
                      <Button
                        size="small"
                        color="error"
                        disabled={row.isMain || removeMutation.isPending}
                        onClick={() => onRemove(row.disciplineId)}
                      >
                        Remove
                      </Button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </DialogContent>
      </Dialog>
      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Add discipline</DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-4 pt-1">
            {actionError ? <Alert severity="error">{actionError}</Alert> : null}
            <TextField
              select
              label="Discipline"
              value={disciplineId}
              onChange={(event) => setDisciplineId(event.target.value)}
            >
              {available.map((discipline) => (
                <MenuItem key={discipline.id} value={discipline.id}>
                  {discipline.name}
                </MenuItem>
              ))}
            </TextField>
            <div className="flex justify-end gap-2">
              <Button onClick={() => setAddOpen(false)}>Cancel</Button>
              <Button
                variant="contained"
                disabled={!disciplineId || assignMutation.isPending}
                onClick={onAssign}
              >
                {assignMutation.isPending ? 'Saving…' : 'Add'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
