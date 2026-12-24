import Button from '@mui/material/Button'
import { Link } from 'react-router'
import { topicCanonicalPath } from '@/features/topics/canonical/topic-canonical-path'
import type { TopicNeighbors } from '@/features/topics/canonical/topic-neighbors'

type TopicCanonicalPagerProps = {
  /** Previous and next topics in catalog order. */
  neighbors: TopicNeighbors
  /** Discipline skill page to keep on prev/next, if the topic was opened from one. */
  fromDisciplineId?: string | null
}

/**
 * Previous / next links for the canonical topic page.
 * @param props - Neighbor topics and an optional discipline return id.
 * @returns The pager row.
 */
export function TopicCanonicalPager({
  neighbors,
  fromDisciplineId,
}: TopicCanonicalPagerProps) {
  return (
    <div className="flex flex-wrap justify-between gap-2">
      {neighbors.prev ? (
        <Button
          component={Link}
          to={topicCanonicalPath(neighbors.prev.slug, fromDisciplineId)}
          variant="outlined"
        >
          Previous: {neighbors.prev.name}
        </Button>
      ) : (
        <span />
      )}
      {neighbors.next ? (
        <Button
          component={Link}
          to={topicCanonicalPath(neighbors.next.slug, fromDisciplineId)}
          variant="outlined"
        >
          Next: {neighbors.next.name}
        </Button>
      ) : null}
    </div>
  )
}
