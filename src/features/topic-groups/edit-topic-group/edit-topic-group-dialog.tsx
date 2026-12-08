import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { TopicGroupForm } from '@/features/topic-groups/topic-group-form'
import { toUpdateTopicGroupInput } from '@/features/topic-groups/topic-group-schema'
import { useUpdateTopicGroup } from '@/features/topic-groups/use-topic-group-mutations'
import type { TopicGroup } from '@/features/topic-groups/topic-groups-types'

type EditTopicGroupDialogProps = {
  /** Group being edited. Null closes the dialog. */
  topicGroup: TopicGroup | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Modal that hosts the edit form for one topic group.
 * @param props - The selected group and close handler.
 * @returns The edit dialog.
 */
export function EditTopicGroupDialog({
  topicGroup,
  onClose,
}: EditTopicGroupDialogProps) {
  // True while a row is selected for editing.
  const open = topicGroup !== null
  // Patches the group and refreshes the catalog.
  const mutation = useUpdateTopicGroup()

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit topic group</DialogTitle>
      <DialogContent>
        {topicGroup ? (
          <TopicGroupForm
            key={topicGroup.id}
            defaultValues={{
              name: topicGroup.name,
              description: topicGroup.description ?? '',
            }}
            onClose={onClose}
            submitLabel="Save"
            pendingLabel="Saving…"
            onSubmit={async (values) => {
              await mutation.mutateAsync({
                id: topicGroup.id,
                input: toUpdateTopicGroupInput(values),
              })
              onClose()
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
