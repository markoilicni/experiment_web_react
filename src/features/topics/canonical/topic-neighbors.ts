import type { Topic } from '@/features/topics/topics-types'

/** Previous and next topics around the current canonical page. */
export type TopicNeighbors = {
  /** Topic before the current one, or null at the start of the group. */
  prev: Topic | null
  /** Topic after the current one, or null at the end of the group. */
  next: Topic | null
}

/**
 * Finds the previous and next topics in an already ordered group list.
 * @param ordered - Topics in catalog reading order.
 * @param slug - Slug of the topic currently shown.
 * @returns Neighbor topics, or nulls when the slug is missing or at an edge.
 */
export function topicNeighbors(
  ordered: readonly Topic[],
  slug: string,
): TopicNeighbors {
  // Index of the current topic in the ordered list.
  const index = ordered.findIndex((topic) => topic.slug === slug)
  if (index < 0) {
    return { prev: null, next: null }
  }
  return {
    prev: index > 0 ? ordered[index - 1] : null,
    next: index < ordered.length - 1 ? ordered[index + 1] : null,
  }
}
