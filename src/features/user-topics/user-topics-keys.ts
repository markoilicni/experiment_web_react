import type { QueryClient } from '@tanstack/react-query'

/**
 * Cache keys for user topic skill queries.
 */
export const userTopicsKeys = {
  /** Root key shared by every user-topics query. */
  all: ['user-topics'] as const,

  /**
   * Key prefix for one subject's skills.
   * @param userId - Subject user id.
   * @returns The shared prefix for that user's skill cache.
   */
  user(userId: string) {
    return [...userTopicsKeys.all, userId] as const
  },

  /**
   * Key for skills listed for a user, optionally filtered by discipline.
   * @param userId - Subject user id.
   * @param disciplineId - Discipline filter, or empty for the unfiltered list.
   * @returns The list key.
   */
  list(userId: string, disciplineId = '') {
    return [...userTopicsKeys.user(userId), 'list', disciplineId] as const
  },
}

/**
 * Marks every skill query for one user stale.
 * @param client - The shared query cache.
 * @param userId - Subject whose skill screens should refetch.
 * @returns The invalidation promise.
 */
export function invalidateUserTopics(client: QueryClient, userId: string) {
  return client.invalidateQueries({ queryKey: userTopicsKeys.user(userId) })
}
