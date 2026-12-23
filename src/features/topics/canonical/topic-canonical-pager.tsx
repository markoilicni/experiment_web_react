import Button from '@mui/material/Button'
import { Link } from 'react-router'
import type { TopicNeighbors } from '@/features/topics/canonical/topic-neighbors'

type TopicCanonicalPagerProps = {
  /** Previous and next topics in catalog order. */
  neighbors: TopicNeighbors
}

/**
 * Previous / next links for the canonical topic page.
 * @param props - Neighbor topics in the same group.
 * @returns The pager row.
 */
export function TopicCanonicalPager({ neighbors }: TopicCanonicalPagerProps) {
  return (
    <div className="flex flex-wrap justify-between gap-2">
      {neighbors.prev ? (
        <Button
          component={Link}
          to={`/topics/${neighbors.prev.slug}`}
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
          to={`/topics/${neighbors.next.slug}`}
          variant="outlined"
        >
          Next: {neighbors.next.name}
        </Button>
      ) : null}
    </div>
  )
}
