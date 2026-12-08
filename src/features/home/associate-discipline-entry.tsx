import AddIcon from '@mui/icons-material/Add'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { useSessionStore } from '@/features/auth/session-store'
import { useDisciplinesQuery } from '@/features/disciplines'
import {
  canAssociateOwnDisciplines,
  useAssignUserDiscipline,
  useUserDisciplinesQuery,
} from '@/features/user-disciplines'
import { ApiError } from '@/shared/api/errors'

/**
 * Lets SUPER/MANAGER attach another discipline to themselves on home.
 * @returns The associate button and dialog, or nothing for PDP/USER.
 */
export function AssociateDisciplineEntry() {
  // Signed-in person receiving the assignment.
  const sessionUser = useSessionStore((state) => state.user)
  // True for SUPER and MANAGER only.
  const allowed = canAssociateOwnDisciplines(sessionUser?.role)
  // Dialog visibility.
  const [open, setOpen] = useState(false)
  // Discipline chosen in the dialog.
  const [disciplineId, setDisciplineId] = useState('')
  // API error from assign.
  const [formError, setFormError] = useState<string | null>(null)

  // Current assignments so already-linked disciplines can be hidden.
  const assignmentsQuery = useUserDisciplinesQuery(sessionUser?.id ?? '')
  // Full catalog for the picker.
  const disciplinesQuery = useDisciplinesQuery()
  // Assigns the chosen discipline to the signed-in user.
  const mutation = useAssignUserDiscipline()

  if (!allowed || !sessionUser) {
    return null
  }

  // Ids already assigned to this person.
  const assignedIds = new Set(
    (assignmentsQuery.data ?? []).map((row) => row.disciplineId),
  )
  // Catalog rows still available to associate.
  const available = (disciplinesQuery.data ?? []).filter(
    (discipline) => !assignedIds.has(discipline.id),
  )

  /** Opens the dialog with the first available discipline selected. */
  function openDialog() {
    setDisciplineId(available[0]?.id ?? '')
    setFormError(null)
    setOpen(true)
  }

  /** Posts the chosen discipline assignment. */
  function onAssign() {
    if (!disciplineId || !sessionUser) {
      return
    }
    setFormError(null)
    mutation.mutate(
      { userId: sessionUser.id, input: { disciplineId } },
      {
        onSuccess: () => setOpen(false),
        onError: (error) => {
          setFormError(
            error instanceof ApiError
              ? error.message
              : 'Unable to associate the discipline',
          )
        },
      },
    )
  }

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<AddIcon />}
        onClick={openDialog}
        disabled={available.length === 0}
      >
        Associate discipline
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Associate discipline</DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-4 pt-1">
            {formError ? <Alert severity="error">{formError}</Alert> : null}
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
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button
                variant="contained"
                disabled={!disciplineId || mutation.isPending}
                onClick={onAssign}
              >
                {mutation.isPending ? 'Saving…' : 'Associate'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
