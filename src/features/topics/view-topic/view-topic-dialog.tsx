import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { TopicCommentsThread } from '@/features/comments'
import type { Topic } from '@/features/topics/topics-types'

type ViewTopicDialogProps = {
  /** Topic whose fields are shown. Null closes the dialog. */
  topic: Topic | null
  /** Called when the dialog should close. */
  onClose: () => void
}

/**
 * Read-only dialog of a topic's admin fields plus its comments thread.
 * @param props - The topic to show and close handler.
 * @returns The view dialog.
 */
export function ViewTopicDialog({ topic, onClose }: ViewTopicDialogProps) {
  // True while a row is selected for viewing.
  const open = topic !== null

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Topic</DialogTitle>
      <DialogContent>
        {topic ? (
          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-2 text-sm">
              <dt className="font-medium text-slate-600">Name</dt>
              <dd>{topic.name}</dd>
              <dt className="font-medium text-slate-600">Slug</dt>
              <dd>{topic.slug}</dd>
              <dt className="font-medium text-slate-600">Description</dt>
              <dd>{topic.description ?? ''}</dd>
              <dt className="font-medium text-slate-600">Level</dt>
              <dd>{topic.level}</dd>
              <dt className="font-medium text-slate-600">PDP topic</dt>
              <dd>{topic.isPdp ? 'Yes' : 'No'}</dd>
              <dt className="font-medium text-slate-600">Needs content update</dt>
              <dd>{topic.needsContentUpdate ? 'Yes' : 'No'}</dd>
              <dt className="font-medium text-slate-600">Content update note</dt>
              <dd>{topic.contentUpdateNote ?? ''}</dd>
            </dl>
            <TopicCommentsThread topicId={topic.id} />
          </div>
        ) : null}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
