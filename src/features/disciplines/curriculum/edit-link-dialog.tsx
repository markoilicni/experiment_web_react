import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { LinkTopicGroupForm } from '@/features/disciplines/curriculum/link-topic-group-form'
import { toLinkLevelFields } from '@/features/disciplines/curriculum/link-topic-group-schema'
import { useUpdateDisciplineTopicGroup } from '@/features/disciplines/curriculum/use-curriculum-mutations'
import type { DisciplineTopicGroupLink } from '@/features/disciplines/curriculum/curriculum-types'

type EditLinkDialogProps = {
  /** Discipline that owns the link. */
  disciplineId: string
  /** Link being edited. Null closes the dialog. */
  link: DisciplineTopicGroupLink | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Modal that edits maxLevel and isPdp on a curriculum link.
 * @param props - Discipline id, selected link, and close handler.
 * @returns The edit dialog.
 */
export function EditLinkDialog({
  disciplineId,
  link,
  onClose,
}: EditLinkDialogProps) {
  // True while a link is selected for editing.
  const open = link !== null
  // Patches the link and refreshes curriculum lists.
  const mutation = useUpdateDisciplineTopicGroup()

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit curriculum link</DialogTitle>
      <DialogContent>
        {link ? (
          <LinkTopicGroupForm
            key={link.id}
            defaultValues={{
              topicGroupId: link.topicGroupId,
              maxLevel: link.maxLevel == null ? '' : String(link.maxLevel),
              isPdp: link.isPdp,
            }}
            topicGroupOptions={[link.topicGroup]}
            lockTopicGroup
            onClose={onClose}
            submitLabel="Save"
            pendingLabel="Saving…"
            onSubmit={async (values) => {
              await mutation.mutateAsync({
                disciplineId,
                topicGroupId: link.topicGroupId,
                input: toLinkLevelFields(values),
              })
              onClose()
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
