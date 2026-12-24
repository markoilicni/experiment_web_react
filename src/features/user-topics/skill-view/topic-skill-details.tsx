import Typography from '@mui/material/Typography'
import { TopicCommentsThread } from '@/features/comments'
import { TopicContentView, type Topic } from '@/features/topics'
import { TopicLessonActions } from '@/features/topics/topic-lesson-actions'

type TopicSkillDetailsProps = {
  /** Effective topic whose lesson and comments are shown. */
  topic: Topic
  /** Discipline skill page that View should return to. */
  disciplineId: string
}

/**
 * Expanded skill-row body: description, shared topic content, and comments.
 * Desktop puts View and Edit on the right of the description.
 * Phones stack those buttons under the description.
 * @param props - The topic shown in this accordion row and the discipline return id.
 * @returns The expanded details panel.
 */
export function TopicSkillDetails({
  topic,
  disciplineId,
}: TopicSkillDetailsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <Typography variant="body2" color="text.secondary" className="min-w-0">
          {topic.description?.trim()
            ? topic.description
            : 'No description yet.'}
        </Typography>
        <TopicLessonActions topic={topic} fromDisciplineId={disciplineId} />
      </div>
      <TopicContentView content={topic.content} />
      <TopicCommentsThread topicId={topic.id} />
    </div>
  )
}
