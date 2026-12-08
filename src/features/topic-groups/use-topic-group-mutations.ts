import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createTopicGroup,
  deleteTopicGroup,
  updateTopicGroup,
} from '@/features/topic-groups/topic-groups-api'
import { invalidateTopicGroups } from '@/features/topic-groups/topic-groups-keys'
import type {
  CreateTopicGroupInput,
  UpdateTopicGroupVariables,
} from '@/features/topic-groups/topic-groups-types'

/**
 * Creates a topic group and refreshes the catalog.
 * @returns The create mutation.
 */
export function useCreateTopicGroup() {
  // Cache used to refresh the list after create.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateTopicGroupInput) => createTopicGroup(input),
    onSuccess: () => invalidateTopicGroups(client),
  })
}

/**
 * Updates a topic group and refreshes the catalog.
 * @returns The update mutation.
 */
export function useUpdateTopicGroup() {
  // Cache used to refresh list and detail after save.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateTopicGroupVariables) =>
      updateTopicGroup(id, input),
    onSuccess: () => invalidateTopicGroups(client),
  })
}

/**
 * Deletes a topic group and refreshes the catalog.
 * @returns The delete mutation.
 */
export function useDeleteTopicGroup() {
  // Cache used to drop the deleted row from open lists.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTopicGroup(id),
    onSuccess: () => invalidateTopicGroups(client),
  })
}
