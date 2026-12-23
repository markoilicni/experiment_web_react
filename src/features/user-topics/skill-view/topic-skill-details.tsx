import Typography from '@mui/material/Typography'
import { TopicCommentsThread } from '@/features/comments'
import { TopicContentView, type Topic } from '@/features/topics'

type TopicSkillDetailsProps = {
  /** Effective topic whose lesson and comments are shown. */
  topic: Topic
}

/**
 * Expanded skill-row body: description, shared topic content, and comments.
 * @param props - The topic shown in this accordion row.
 * @returns The expanded details panel.
 */
export function TopicSkillDetails({ topic }: TopicSkillDetailsProps) {
  return (
    <div className="flex flex-col gap-3 pl-10 pb-1">
      <Typography variant="body2" color="text.secondary">
        {topic.description?.trim()
          ? topic.description
          : 'No description yet.'}
      </Typography>
      <TopicContentView content={topic.content} />
      <TopicCommentsThread topicId={topic.id} />
    </div>
  )
}
