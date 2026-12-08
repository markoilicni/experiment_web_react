import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useState } from 'react'
import { useSessionStore } from '@/features/auth/session-store'
import { BatchCreateTopicsForm } from '@/features/topics/batch-create-topics/batch-create-topics-form'
import { canWriteTopics } from '@/features/topics/topic-permissions'
import { toCreateTopicInputs } from '@/features/topics/topic-schema'
import { useCreateTopicsBatch } from '@/features/topics/use-topic-mutations'

type BatchCreateTopicsEntryProps = {
  /** Catalog group that will own the new topics. */
  topicGroupId: string
}

/**
 * Batch-create button and dialog on the topics admin page. SUPER only.
 * @param props - The group id for the batch request.
 * @returns The button and dialog, or nothing when this person cannot create.
 */
export function BatchCreateTopicsEntry({
  topicGroupId,
}: BatchCreateTopicsEntryProps) {
  // Signed-in role used for the write gate.
  const role = useSessionStore((state) => state.user?.role)
  // True only for SUPER in the phase-1 UI.
  const allowed = canWriteTopics(role)
  // Dialog visibility.
  const [open, setOpen] = useState(false)
  // Bumped each open so the form does not keep previous entries.
  const [formKey, setFormKey] = useState(0)
  // Posts the batch and refreshes the list.
  const mutation = useCreateTopicsBatch(topicGroupId)

  if (!allowed) {
    return null
  }

  /** Opens a fresh batch form. */
  function openDialog() {
    setFormKey((key) => key + 1)
    setOpen(true)
  }

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<PlaylistAddIcon />}
        onClick={openDialog}
      >
        Batch create
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Batch create topics</DialogTitle>
        <DialogContent>
          {open ? (
            <BatchCreateTopicsForm
              key={formKey}
              onClose={() => setOpen(false)}
              onSubmit={async (values) => {
                await mutation.mutateAsync(toCreateTopicInputs(values))
                setOpen(false)
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
