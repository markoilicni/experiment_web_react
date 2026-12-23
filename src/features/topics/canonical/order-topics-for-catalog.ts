import type { Topic } from '@/features/topics/topics-types'

/**
 * Orders catalog topics with PDP topics first, then non-PDP.
 * Relative order inside each group is preserved.
 * @param topics - Topics that belong to one group.
 * @returns A new array in catalog reading order.
 */
export function orderTopicsForCatalog(topics: readonly Topic[]): Topic[] {
  // PDP topics keep their incoming relative order.
  const pdp = topics.filter((topic) => topic.isPdp)
  // Non-PDP topics follow after every PDP topic.
  const rest = topics.filter((topic) => !topic.isPdp)
  return [...pdp, ...rest]
}
