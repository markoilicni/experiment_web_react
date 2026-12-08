import type { QueryClient } from '@tanstack/react-query'
import { disciplinesKeys } from '@/features/disciplines/disciplines-keys'

/**
 * Cache keys for curriculum links and exclusions under a discipline.
 */
export const curriculumKeys = {
  /**
   * Root key for one discipline's curriculum queries.
   * @param disciplineId - Discipline id from the route.
   * @returns The shared prefix for that discipline's curriculum cache.
   */
  all(disciplineId: string) {
    return [...disciplinesKeys.all, 'curriculum', disciplineId] as const
  },

  /**
   * Key for curriculum links on one discipline.
   * @param disciplineId - Discipline id from the route.
   * @returns The links list key.
   */
  links(disciplineId: string) {
    return [...curriculumKeys.all(disciplineId), 'links'] as const
  },

  /**
   * Key for topic exclusions on one discipline.
   * @param disciplineId - Discipline id from the route.
   * @returns The exclusions list key.
   */
  exclusions(disciplineId: string) {
    return [...curriculumKeys.all(disciplineId), 'exclusions'] as const
  },

  /**
   * Key for topics loaded for the exclusion picker from one group.
   * @param topicGroupId - Linked catalog group id.
   * @returns The topics list key.
   */
  groupTopics(topicGroupId: string) {
    return [...disciplinesKeys.all, 'group-topics', topicGroupId] as const
  },
}

/**
 * Marks curriculum queries for one discipline stale.
 * @param client - The shared query cache.
 * @param disciplineId - Discipline whose curriculum screens are open.
 * @returns The invalidation promise.
 */
export function invalidateCurriculum(client: QueryClient, disciplineId: string) {
  return client.invalidateQueries({
    queryKey: curriculumKeys.all(disciplineId),
  })
}
