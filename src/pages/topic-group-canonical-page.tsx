import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useMemo } from 'react'
import { useParams } from 'react-router'
import {
  TopicGroupTopicList,
  useTopicGroupBySlugQuery,
} from '@/features/topic-groups'
import { orderTopicsForCatalog, useTopicsQuery } from '@/features/topics'

/**
 * Auth-required canonical page for one topic group.
 * Lists topic links with PDP topics first, then non-PDP.
 * @returns The `/topic-groups/:slug` screen.
 */
export function TopicGroupCanonicalPage() {
  // Group slug from `/topic-groups/:slug`.
  const { slug = '' } = useParams()
  // Group row loaded by slug.
  const topicGroupQuery = useTopicGroupBySlugQuery(slug)
  // Group id used to list topics after the slug lookup succeeds.
  const topicGroupId = topicGroupQuery.data?.id ?? ''
  // Topics in this group.
  const topicsQuery = useTopicsQuery(topicGroupId)

  // Catalog-ordered topics for the link list.
  const orderedTopics = useMemo(
    () => orderTopicsForCatalog(topicsQuery.data ?? []),
    [topicsQuery.data],
  )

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

  // Loaded group for the heading.
  const topicGroup = topicGroupQuery.data

  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h4" component="h1">
        {topicGroup.name}
      </Typography>
      {topicGroup.description?.trim() ? (
        <Typography component="p" color="text.secondary">
          {topicGroup.description}
        </Typography>
      ) : null}
      {topicsQuery.isError ? (
        <Typography component="p" color="error">
          {topicsQuery.error instanceof Error
            ? topicsQuery.error.message
            : 'Failed to load topics'}
        </Typography>
      ) : null}
      {topicsQuery.isLoading ? (
        <div className="flex justify-center py-8">
          <CircularProgress />
        </div>
      ) : (
        <TopicGroupTopicList topics={orderedTopics} />
      )}
    </div>
  )
}
