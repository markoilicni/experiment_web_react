import { useQuery } from '@tanstack/react-query'
import { listUserTopics } from '@/features/user-topics/user-topics-api'
import { userTopicsKeys } from '@/features/user-topics/user-topics-keys'

/**
 * Loads checked skills for a user, optionally filtered to one discipline.
 * @param userId - Subject user id, or empty while waiting.
 * @param disciplineId - Discipline filter from the skill-view route.
 * @returns The list query result.
 */
export function useUserTopicsQuery(userId: string, disciplineId = '') {
  return useQuery({
    queryKey: userTopicsKeys.list(userId, disciplineId),
    queryFn: () => listUserTopics(userId, disciplineId || undefined),
    enabled: userId.length > 0,
  })
}
