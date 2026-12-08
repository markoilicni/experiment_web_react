import { apiFetch } from '@/shared/api/client'
import type {
  AssignDisciplineInput,
  UpdateUserDisciplineInput,
  UserDisciplineAssignment,
} from '@/features/user-disciplines/user-disciplines-types'

/**
 * Lists disciplines for one user. Main comes first from the API.
 * @param userId - User whose assignments are listed.
 * @returns The assignment rows with nested disciplines.
 */
export function listUserDisciplines(userId: string) {
  return apiFetch<UserDisciplineAssignment[]>(
    `/api/v1/users/${userId}/disciplines`,
  )
}

/**
 * Assigns a discipline to a user.
 * @param userId - User receiving the assignment.
 * @param input - Discipline id to attach.
 * @returns The created assignment.
 */
export function assignUserDiscipline(
  userId: string,
  input: AssignDisciplineInput,
) {
  return apiFetch<UserDisciplineAssignment>(
    `/api/v1/users/${userId}/disciplines`,
    {
      method: 'POST',
      body: JSON.stringify(input),
    },
  )
}

/**
 * Updates a user–discipline assignment (set main / lock).
 * @param userId - User who owns the assignment.
 * @param disciplineId - Discipline on that assignment.
 * @param input - Fields to change.
 * @returns The updated assignment.
 */
export function updateUserDiscipline(
  userId: string,
  disciplineId: string,
  input: UpdateUserDisciplineInput,
) {
  return apiFetch<UserDisciplineAssignment>(
    `/api/v1/users/${userId}/disciplines/${disciplineId}`,
    {
      method: 'PATCH',
      body: JSON.stringify(input),
    },
  )
}

/**
 * Removes a non-main discipline assignment.
 * @param userId - User who owns the assignment.
 * @param disciplineId - Discipline to remove.
 * @returns Nothing when remove succeeds.
 */
export function removeUserDiscipline(userId: string, disciplineId: string) {
  return apiFetch<void>(`/api/v1/users/${userId}/disciplines/${disciplineId}`, {
    method: 'DELETE',
  })
}
