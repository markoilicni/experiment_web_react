import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  assignUserDiscipline,
  removeUserDiscipline,
  updateUserDiscipline,
} from '@/features/user-disciplines/user-disciplines-api'
import { invalidateUserDisciplines } from '@/features/user-disciplines/user-disciplines-keys'
import type {
  AssignDisciplineVariables,
  RemoveUserDisciplineVariables,
  UpdateUserDisciplineVariables,
} from '@/features/user-disciplines/user-disciplines-types'

/**
 * Assigns a discipline and refreshes that user's list and users tables.
 * @returns The assign mutation.
 */
export function useAssignUserDiscipline() {
  // Cache used to refresh assignments and main-discipline labels.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ userId, input }: AssignDisciplineVariables) =>
      assignUserDiscipline(userId, input),
    onSuccess: (_data, variables) =>
      invalidateUserDisciplines(client, variables.userId),
  })
}

/**
 * Updates an assignment (set main) and refreshes related caches.
 * @returns The update mutation.
 */
export function useUpdateUserDiscipline() {
  // Cache used to refresh assignments after set-main.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({
      userId,
      disciplineId,
      input,
    }: UpdateUserDisciplineVariables) =>
      updateUserDiscipline(userId, disciplineId, input),
    onSuccess: (_data, variables) =>
      invalidateUserDisciplines(client, variables.userId),
  })
}

/**
 * Removes a non-main assignment and refreshes related caches.
 * @returns The remove mutation.
 */
export function useRemoveUserDiscipline() {
  // Cache used to drop the assignment from open lists.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ userId, disciplineId }: RemoveUserDisciplineVariables) =>
      removeUserDiscipline(userId, disciplineId),
    onSuccess: (_data, variables) =>
      invalidateUserDisciplines(client, variables.userId),
  })
}
