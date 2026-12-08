import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { DisciplineForm } from '@/features/disciplines/discipline-form'
import { useUpdateDiscipline } from '@/features/disciplines/use-discipline-mutations'
import type { Discipline } from '@/features/disciplines/disciplines-types'

type EditDisciplineDialogProps = {
  /** Discipline being edited. Null closes the dialog. */
  discipline: Discipline | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Modal that hosts the edit form for one discipline.
 * @param props - The selected discipline and close handler.
 * @returns The edit dialog.
 */
export function EditDisciplineDialog({
  discipline,
  onClose,
}: EditDisciplineDialogProps) {
  // True while a row is selected for editing.
  const open = discipline !== null
  // Patches the discipline and refreshes the catalog.
  const mutation = useUpdateDiscipline()

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit discipline</DialogTitle>
      <DialogContent>
        {discipline ? (
          <DisciplineForm
            key={discipline.id}
            defaultValues={{
              name: discipline.name,
              description: discipline.description,
            }}
            onClose={onClose}
            submitLabel="Save"
            pendingLabel="Saving…"
            onSubmit={async (values) => {
              await mutation.mutateAsync({
                id: discipline.id,
                input: values,
              })
              onClose()
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
