import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { Link, useParams } from 'react-router'
import { useTopicGroupQuery } from '@/features/topic-groups'

/**
 * Placeholder for topics admin under a shared catalog group.
 * Keeps the topic-group → topics route reachable until topics CRUD lands.
 * @returns The nested topics stub for one group.
 */
export function TopicGroupTopicsPage() {
  // Topic group id from `/topic-groups/:topicGroupId/topics`.
  const { topicGroupId = '' } = useParams()
  // Group name for the heading when the detail loads.
  const topicGroupQuery = useTopicGroupQuery(topicGroupId)

  if (topicGroupQuery.isLoading) {
    return (
      <div className="flex justify-center py-8">
        <CircularProgress />
      </div>
    )
  }

  if (topicGroupQuery.isError || !topicGroupQuery.data) {
    return (
      <Typography component="p" color="error">
        {topicGroupQuery.error instanceof Error
          ? topicGroupQuery.error.message
          : 'Topic group not found'}
      </Typography>
    )
  }

  // Loaded group for the page title.
  const topicGroup = topicGroupQuery.data

  return (
    <div className="flex flex-col gap-3">
      <Typography
        variant="body2"
        component={Link}
        to="/topic-groups"
        sx={{ color: 'text.secondary', textDecoration: 'none' }}
      >
        ← Topic groups
      </Typography>
      <Typography variant="h4" component="h1">
        {topicGroup.name} topics
      </Typography>
      <Typography component="p" color="text.secondary">
        Topics admin for this shared group will land here. Editing a topic
        affects every discipline that links the group.
      </Typography>
    </div>
  )
}
