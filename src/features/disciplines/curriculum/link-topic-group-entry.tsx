import AddIcon from '@mui/icons-material/Add'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useState } from 'react'
import { LinkTopicGroupForm } from '@/features/disciplines/curriculum/link-topic-group-form'
import { toLinkLevelFields } from '@/features/disciplines/curriculum/link-topic-group-schema'
import { useLinkTopicGroup } from '@/features/disciplines/curriculum/use-curriculum-mutations'
import { canWriteDisciplines } from '@/features/disciplines/discipline-permissions'
import { useSessionStore } from '@/features/auth/session-store'
import type { TopicGroup } from '@/features/topic-groups'

type LinkTopicGroupEntryProps = {
  /** Discipline receiving the new link. */
  disciplineId: string
  /** Catalog groups not already linked to this discipline. */
  availableGroups: readonly TopicGroup[]
}

/**
 * Link button and dialog for attaching a shared topic group.
 * SUPER only in the phase-1 UI.
 * @param props - Discipline id and unlinked catalog options.
 * @returns The button and dialog, or nothing when linking is not allowed.
 */
export function LinkTopicGroupEntry({
  disciplineId,
  availableGroups,
}: LinkTopicGroupEntryProps) {
  // Signed-in role used for the write gate.
  const role = useSessionStore((state) => state.user?.role)
  // True only for SUPER.
  const allowed = canWriteDisciplines(role)
  // Dialog visibility.
  const [open, setOpen] = useState(false)
  // Bumped each open so the form does not keep previous entries.
  const [formKey, setFormKey] = useState(0)
  // Posts the new link and refreshes curriculum lists.
  const mutation = useLinkTopicGroup(disciplineId)

  if (!allowed) {
    return null
  }

  /** Opens a fresh link form when at least one group is available. */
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
          disabled={availableGroups.length === 0}
        >
          Link topic group
        </Button>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Link topic group</DialogTitle>
        <DialogContent>
          {open ? (
            <LinkTopicGroupForm
              key={formKey}
              defaultValues={{
                topicGroupId: availableGroups[0]?.id ?? '',
                maxLevel: '',
                isPdp: false,
              }}
              topicGroupOptions={availableGroups}
              onClose={() => setOpen(false)}
              submitLabel="Link"
              pendingLabel="Linking…"
              onSubmit={async (values) => {
                await mutation.mutateAsync({
                  topicGroupId: values.topicGroupId,
                  ...toLinkLevelFields(values),
                })
                setOpen(false)
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
