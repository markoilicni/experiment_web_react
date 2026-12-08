import type { QueryClient } from '@tanstack/react-query'
import { usersKeys } from '@/features/users/users-keys'

/**
 * Cache keys for user–discipline assignments.
 */
export const userDisciplinesKeys = {
  /**
   * Root key for one user's discipline assignments.
   * @param userId - User id from the session or users list.
   * @returns The shared prefix for that user's discipline queries.
   */
  all(userId: string) {
    return [...usersKeys.all, 'disciplines', userId] as const
  },

  /**
   * Key for the assignment list for one user.
   * @param userId - User id from the session or users list.
   * @returns The list key.
   */
  list(userId: string) {
    return [...userDisciplinesKeys.all(userId), 'list'] as const
  },
}

/**
 * Marks one user's discipline assignments stale.
 * Also invalidates users lists so mainDisciplineName refreshes.
 * @param client - The shared query cache.
 * @param userId - User whose assignments changed.
 * @returns The invalidation promise.
 */
export async function invalidateUserDisciplines(
  client: QueryClient,
  userId: string,
) {
  await client.invalidateQueries({ queryKey: userDisciplinesKeys.all(userId) })
  await client.invalidateQueries({ queryKey: usersKeys.all })
}
