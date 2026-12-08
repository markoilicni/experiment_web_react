import AddIcon from '@mui/icons-material/Add'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useState } from 'react'
import { useSessionStore } from '@/features/auth/session-store'
import { TopicGroupForm } from '@/features/topic-groups/topic-group-form'
import { canWriteTopicGroups } from '@/features/topic-groups/topic-group-permissions'
import { toCreateTopicGroupInput } from '@/features/topic-groups/topic-group-schema'
import { useCreateTopicGroup } from '@/features/topic-groups/use-topic-group-mutations'

/**
 * Create button and dialog on the topic-groups page. SUPER only.
 * @returns The button and dialog, or nothing when this person cannot create.
 */
export function CreateTopicGroupEntry() {
  // Signed-in role used for the write gate.
  const role = useSessionStore((state) => state.user?.role)
  // True only for SUPER in the phase-1 UI.
  const allowed = canWriteTopicGroups(role)
  // Dialog visibility.
  const [open, setOpen] = useState(false)
  // Bumped each open so the form does not keep previous entries.
  const [formKey, setFormKey] = useState(0)
  // Posts the new group and refreshes the list.
  const mutation = useCreateTopicGroup()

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
        <DialogTitle>Create topic group</DialogTitle>
        <DialogContent>
          {open ? (
            <TopicGroupForm
              key={formKey}
              defaultValues={{ name: '', description: '' }}
              onClose={() => setOpen(false)}
              submitLabel="Create"
              pendingLabel="Creating…"
              onSubmit={async (values) => {
                await mutation.mutateAsync(toCreateTopicGroupInput(values))
                setOpen(false)
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
