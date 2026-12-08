import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import type { TopicGroup } from '@/features/topic-groups/topic-groups-types'

type ViewTopicGroupDialogProps = {
  /** Group whose fields are shown. Null closes the dialog. */
  topicGroup: TopicGroup | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Read-only dialog of a topic group's basic fields.
 * @param props - The group to show and close handler.
 * @returns The view dialog.
 */
export function ViewTopicGroupDialog({
  topicGroup,
  onClose,
}: ViewTopicGroupDialogProps) {
  // True while a row is selected for viewing.
  const open = topicGroup !== null

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Topic group</DialogTitle>
      <DialogContent>
        {topicGroup ? (
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-2 text-sm">
            <dt className="font-medium text-slate-600">Name</dt>
            <dd>{topicGroup.name}</dd>
            <dt className="font-medium text-slate-600">Description</dt>
            <dd>{topicGroup.description ?? ''}</dd>
          </dl>
        ) : null}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
