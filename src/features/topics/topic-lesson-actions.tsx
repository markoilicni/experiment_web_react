import Button from '@mui/material/Button'
import { Link } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import { topicCanonicalPath } from '@/features/topics/canonical/topic-canonical-path'
import { topicContentEditPath } from '@/features/topics/topic-content-edit-path'
import { canWriteTopicContent } from '@/features/topics/topic-content-permissions'
import type { Topic } from '@/features/topics/topics-types'

type TopicLessonActionsProps = {
  /** Topic whose canonical page or content editor may open. */
  topic: Topic
  /** Discipline skill page to remember on View, if the lesson was opened from one. */
  fromDisciplineId?: string | null
  /** True when the View button should appear. Canonical pages already are the view. */
  showView?: boolean
}

/**
 * View and Edit actions for a topic lesson.
 * Edit appears only when the signed-in role may write topic content.
 * @param props - Topic, optional discipline return id, and whether View is shown.
 * @returns The action buttons, or null when neither action applies.
 */
export function TopicLessonActions({
  topic,
  fromDisciplineId,
  showView = true,
}: TopicLessonActionsProps) {
  // Signed-in role used for the content-edit gate.
  const role = useSessionStore((state) => state.user?.role)
  // SUPER and PDP may open the dedicated content editor.
  const canEdit = canWriteTopicContent(role)
  // Canonical lesson URL, keeping the discipline return path when present.
  const viewTo = topicCanonicalPath(topic.slug, fromDisciplineId)
  // Admin content editor for this topic.
  const editTo = topicContentEditPath(topic.topicGroupId, topic.id)

  if (!showView && !canEdit) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-2">
      {showView ? (
        <Button component={Link} to={viewTo} size="small" variant="outlined">
          View
        </Button>
      ) : null}
      {canEdit ? (
        <Button component={Link} to={editTo} size="small" variant="contained">
          Edit
        </Button>
      ) : null}
    </div>
  )
}
