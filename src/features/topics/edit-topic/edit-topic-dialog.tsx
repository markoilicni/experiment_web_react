import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { TopicForm } from '@/features/topics/topic-form'
import { toUpdateTopicInput } from '@/features/topics/topic-schema'
import { useUpdateTopic } from '@/features/topics/use-topic-mutations'
import type { Topic } from '@/features/topics/topics-types'

type EditTopicDialogProps = {
  /** Catalog group shown on the page (topic group cannot change here). */
  topicGroupId: string
  /** Topic being edited. Null closes the dialog. */
  topic: Topic | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Modal that hosts the edit form for one topic.
 * @param props - The selected topic, its group, and close handler.
 * @returns The edit dialog.
 */
export function EditTopicDialog({
  topicGroupId,
  topic,
  onClose,
}: EditTopicDialogProps) {
  // True while a row is selected for editing.
  const open = topic !== null
  // Patches the topic and refreshes the catalog list.
  const mutation = useUpdateTopic(topicGroupId)

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit topic</DialogTitle>
      <DialogContent>
        {topic ? (
          <TopicForm
            key={topic.id}
            defaultValues={{
              name: topic.name,
              description: topic.description ?? '',
              level: topic.level,
              isPdp: topic.isPdp,
            }}
            onClose={onClose}
            submitLabel="Save"
            pendingLabel="Saving…"
            onSubmit={async (values) => {
              await mutation.mutateAsync({
                id: topic.id,
                input: toUpdateTopicInput(values),
              })
              onClose()
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
