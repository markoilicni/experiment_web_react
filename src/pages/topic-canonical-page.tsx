import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { TopicCommentsGate } from '@/features/comments'
import {
  TopicCanonicalPager,
  TopicContentView,
  orderTopicsForCatalog,
  topicNeighbors,
  useTopicBySlugQuery,
  useTopicsQuery,
} from '@/features/topics'
import { TopicLessonActions } from '@/features/topics/topic-lesson-actions'
import {
  disciplineSkillPath,
  readFromDisciplineId,
} from '@/features/topics/canonical/topic-canonical-path'
import { useTopicGroupQuery } from '@/features/topic-groups'

/**
 * Public canonical page for one catalog topic.
 * Shows description, group-order pager, lesson content, comments, and a quiz slot.
 * Comments require a signed-in user. `fromDiscipline` adds a back link to that skill page.
 * @returns The `/topics/:slug` screen.
 */
export function TopicCanonicalPage() {
  // Topic slug from `/topics/:slug`.
  const { slug = '' } = useParams()
  // Query string that may carry the discipline skill return path.
  const [searchParams] = useSearchParams()
  // Discipline id to reopen after View, or null on a plain catalog visit.
  const fromDisciplineId = readFromDisciplineId(searchParams.toString())
  // Topic row, including content JSON.
  const topicQuery = useTopicBySlugQuery(slug)
  // Group id used to load siblings and the parent group name.
  const topicGroupId = topicQuery.data?.topicGroupId ?? ''
  // Parent group for the breadcrumb back to `/topic-groups/:slug`.
  const topicGroupQuery = useTopicGroupQuery(topicGroupId)
  // Sibling topics used for prev/next in catalog order.
  const topicsQuery = useTopicsQuery(topicGroupId)

  // Catalog-ordered siblings for this topic's group.
  const orderedTopics = useMemo(
    () => orderTopicsForCatalog(topicsQuery.data ?? []),
    [topicsQuery.data],
  )
  // Previous and next topics around the current slug.
  const neighbors = topicNeighbors(orderedTopics, slug)

  if (topicQuery.isLoading) {
    return (
      <div className="flex justify-center py-8">
        <CircularProgress />
      </div>
    )
  }

  if (topicQuery.isError || !topicQuery.data) {
    return (
      <Typography component="p" color="error">
        {topicQuery.error instanceof Error
          ? topicQuery.error.message
          : 'Topic not found'}
      </Typography>
    )
  }

  // Loaded topic for the heading and lesson.
  const topic = topicQuery.data
  // Parent group slug when the group detail has loaded.
  const groupSlug = topicGroupQuery.data?.slug

  return (
    <div className="flex flex-col gap-4">
      {fromDisciplineId ? (
        <Typography
          variant="body2"
          component={Link}
          to={disciplineSkillPath(fromDisciplineId)}
          sx={{ color: 'text.secondary', textDecoration: 'none' }}
        >
          ← Discipline
        </Typography>
      ) : null}
      {groupSlug ? (
        <Typography
          variant="body2"
          component={Link}
          to={`/topic-groups/${groupSlug}`}
          sx={{ color: 'text.secondary', textDecoration: 'none' }}
        >
          ← {topicGroupQuery.data?.name ?? 'Topic group'}
        </Typography>
      ) : null}
      <Typography variant="h4" component="h1">
        {topic.name}
      </Typography>
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        {topic.description?.trim() ? (
          <Typography component="p" color="text.secondary" className="min-w-0">
            {topic.description}
          </Typography>
        ) : (
          <span />
        )}
        <TopicLessonActions topic={topic} showView={false} />
      </div>
      <TopicCanonicalPager
        neighbors={neighbors}
        fromDisciplineId={fromDisciplineId}
      />
      <TopicContentView content={topic.content} />
      <TopicCommentsGate topicId={topic.id} />
    </div>
  )
}
