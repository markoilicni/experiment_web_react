import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createDiscipline,
  deleteDiscipline,
  updateDiscipline,
} from '@/features/disciplines/disciplines-api'
import { invalidateDisciplines } from '@/features/disciplines/disciplines-keys'
import type {
  CreateDisciplineInput,
  UpdateDisciplineVariables,
} from '@/features/disciplines/disciplines-types'

/**
 * Creates a discipline and refreshes the catalog.
 * @returns The create mutation.
 */
export function useCreateDiscipline() {
  // Cache used to refresh the list after create.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateDisciplineInput) => createDiscipline(input),
    onSuccess: () => invalidateDisciplines(client),
  })
}

/**
 * Updates a discipline and refreshes the catalog.
 * @returns The update mutation.
 */
export function useUpdateDiscipline() {
  // Cache used to refresh list and detail after save.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateDisciplineVariables) =>
      updateDiscipline(id, input),
    onSuccess: () => invalidateDisciplines(client),
  })
}

/**
 * Deletes a discipline and refreshes the catalog.
 * @returns The delete mutation.
 */
export function useDeleteDiscipline() {
  // Cache used to drop the deleted row from open lists.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteDiscipline(id),
    onSuccess: () => invalidateDisciplines(client),
  })
}
