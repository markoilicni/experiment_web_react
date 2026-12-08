import { useQuery } from '@tanstack/react-query'
import { listUserDisciplines } from '@/features/user-disciplines/user-disciplines-api'
import { userDisciplinesKeys } from '@/features/user-disciplines/user-disciplines-keys'

/**
 * Loads discipline assignments for one user.
 * @param userId - User id, or empty while the screen is closed.
 * @returns The list query result.
 */
export function useUserDisciplinesQuery(userId: string) {
  return useQuery({
    queryKey: userDisciplinesKeys.list(userId),
    queryFn: () => listUserDisciplines(userId),
    enabled: userId.length > 0,
  })
}
