import AddIcon from '@mui/icons-material/Add'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useState } from 'react'
import { useSessionStore } from '@/features/auth/session-store'
import { TopicForm } from '@/features/topics/topic-form'
import { canWriteTopics } from '@/features/topics/topic-permissions'
import { toCreateTopicInput } from '@/features/topics/topic-schema'
import { useCreateTopic } from '@/features/topics/use-topic-mutations'

type CreateTopicEntryProps = {
  /** Catalog group that will own the new topic. */
  topicGroupId: string
}

/**
 * Create button and dialog on the topics admin page. SUPER only.
 * @param props - The group id for the create request.
 * @returns The button and dialog, or nothing when this person cannot create.
 */
export function CreateTopicEntry({ topicGroupId }: CreateTopicEntryProps) {
  // Signed-in role used for the write gate.
  const role = useSessionStore((state) => state.user?.role)
  // True only for SUPER in the phase-1 UI.
  const allowed = canWriteTopics(role)
  // Dialog visibility.
  const [open, setOpen] = useState(false)
  // Bumped each open so the form does not keep previous entries.
  const [formKey, setFormKey] = useState(0)
  // Posts the new topic and refreshes the list.
  const mutation = useCreateTopic(topicGroupId)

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
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={openDialog}
      >
        Create
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Create topic</DialogTitle>
        <DialogContent>
          {open ? (
            <TopicForm
              key={formKey}
              defaultValues={{
                name: '',
                slug: '',
                description: '',
                level: 1,
                isPdp: false,
                needsContentUpdate: false,
                contentUpdateNote: '',
              }}
              allowCatalogFields
              allowContentFlags={false}
              onClose={() => setOpen(false)}
              submitLabel="Create"
              pendingLabel="Creating…"
              onSubmit={async (values) => {
                await mutation.mutateAsync(toCreateTopicInput(values))
                setOpen(false)
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
