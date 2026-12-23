import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import type { Topic } from '@/features/topics'

type TopicGroupTopicListProps = {
  /** Topics in catalog order (PDP first, then non-PDP). */
  topics: readonly Topic[]
}

/**
 * Lists canonical topic links for one topic group.
 * @param props - Ordered topics in the group.
 * @returns The topic link list, or an empty-state note.
 */
export function TopicGroupTopicList({ topics }: TopicGroupTopicListProps) {
  if (topics.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        No topics in this group yet.
      </Typography>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {topics.map((topic) => (
        <li key={topic.id} className="flex flex-wrap items-baseline gap-x-2">
          <Typography
            component={Link}
            to={`/topics/${topic.slug}`}
            variant="body1"
            sx={{ color: 'primary.main', textDecoration: 'none' }}
          >
            {topic.name}
          </Typography>
          {topic.isPdp ? (
            <Typography component="span" variant="body2" color="text.secondary">
              PDP
            </Typography>
          ) : null}
        </li>
      ))}
    </ul>
  )
}
