import AddIcon from '@mui/icons-material/Add'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useState } from 'react'
import { DisciplineForm } from '@/features/disciplines/discipline-form'
import { canWriteDisciplines } from '@/features/disciplines/discipline-permissions'
import { useCreateDiscipline } from '@/features/disciplines/use-discipline-mutations'
import { useSessionStore } from '@/features/auth/session-store'

/**
 * Create button and dialog on the disciplines page. SUPER only.
 * @returns The button and dialog, or nothing when this person cannot create.
 */
export function CreateDisciplineEntry() {
  // Signed-in role used for the write gate.
  const role = useSessionStore((state) => state.user?.role)
  // True only for SUPER.
  const allowed = canWriteDisciplines(role)
  // Dialog visibility.
  const [open, setOpen] = useState(false)
  // Bumped each open so the form does not keep previous entries.
  const [formKey, setFormKey] = useState(0)
  // Posts the new discipline and refreshes the list.
  const mutation = useCreateDiscipline()

  if (!allowed) {
    return null
  }

  /** Opens a fresh create form. */
  function openDialog() {
    setFormKey((key) => key + 1)
    setOpen(true)
  }

  return (
    <>
      <div className="flex justify-end">
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openDialog}
        >
          Create
        </Button>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Create discipline</DialogTitle>
        <DialogContent>
          {open ? (
            <DisciplineForm
              key={formKey}
              defaultValues={{ name: '', description: '' }}
              onClose={() => setOpen(false)}
              submitLabel="Create"
              pendingLabel="Creating…"
              onSubmit={async (values) => {
                await mutation.mutateAsync(values)
                setOpen(false)
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
