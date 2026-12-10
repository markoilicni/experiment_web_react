import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useSessionStore } from '@/features/auth/session-store'
import { canWriteTopicContentFlags } from '@/features/topics/topic-content-flag-permissions'
import { TopicForm } from '@/features/topics/topic-form'
import { canWriteTopics } from '@/features/topics/topic-permissions'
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
 * SUPER edits catalog fields and content flags; MANAGER edits flags only.
 * @param props - The selected topic, its group, and close handler.
 * @returns The edit dialog.
 */
export function EditTopicDialog({
  topicGroupId,
  topic,
  onClose,
}: EditTopicDialogProps) {
  // Signed-in role used for field gates.
  const role = useSessionStore((state) => state.user?.role)
  // True while a row is selected for editing.
  const open = topic !== null
  // Patches the topic and refreshes the catalog list.
  const mutation = useUpdateTopic(topicGroupId)
  // SUPER (and later PDP) may change catalog fields in this UI.
  const includeCatalogFields = canWriteTopics(role)
  // SUPER and MANAGER may set content-update flags.
  const includeContentFlags = canWriteTopicContentFlags(role)

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit topic</DialogTitle>
      <DialogContent>
        {topic ? (
          <TopicForm
            key={topic.id}
            defaultValues={{
              name: topic.name,
              slug: topic.slug,
              description: topic.description ?? '',
              level: topic.level,
              isPdp: topic.isPdp,
              needsContentUpdate: topic.needsContentUpdate,
              contentUpdateNote: topic.contentUpdateNote ?? '',
            }}
            allowCatalogFields={includeCatalogFields}
            allowContentFlags={includeContentFlags}
            onClose={onClose}
            submitLabel="Save"
            pendingLabel="Saving…"
            onSubmit={async (values) => {
              await mutation.mutateAsync({
                id: topic.id,
                input: toUpdateTopicInput(values, {
                  includeCatalogFields,
                  includeContentFlags,
                }),
              })
              onClose()
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
