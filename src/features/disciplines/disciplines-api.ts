import { apiFetch } from '@/shared/api/client'
import type {
  CreateDisciplineInput,
  Discipline,
  UpdateDisciplineInput,
} from '@/features/disciplines/disciplines-types'

/**
 * Loads every discipline. Newest first from the API.
 * @returns The full catalog list.
 */
export function listDisciplines() {
  return apiFetch<Discipline[]>('/api/v1/disciplines')
}

/**
 * Loads one discipline.
 * @param id - Discipline id from the list or the route.
 * @returns That discipline.
 */
export function getDiscipline(id: string) {
  return apiFetch<Discipline>(`/api/v1/disciplines/${id}`)
}

/**
 * Creates a discipline. SUPER only.
 * @param input - Name and description from the form.
 * @returns The created discipline.
 */
export function createDiscipline(input: CreateDisciplineInput) {
  return apiFetch<Discipline>('/api/v1/disciplines', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

/**
 * Patches one discipline. SUPER only.
 * @param id - Discipline being edited.
 * @param input - Fields this save changes.
 * @returns The updated discipline.
 */
export function updateDiscipline(id: string, input: UpdateDisciplineInput) {
  return apiFetch<Discipline>(`/api/v1/disciplines/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  })
}

/**
 * Deletes a discipline. SUPER only.
 * The API returns 409 when users are assigned or topic groups are still linked.
 * @param id - Discipline to delete.
 * @returns Nothing when delete succeeds.
 */
export function deleteDiscipline(id: string) {
  return apiFetch<void>(`/api/v1/disciplines/${id}`, {
    method: 'DELETE',
  })
}
