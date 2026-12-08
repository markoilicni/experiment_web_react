import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createTopicExclusion,
  linkTopicGroup,
  unlinkTopicGroup,
  updateDisciplineTopicGroup,
  deleteTopicExclusion,
} from '@/features/disciplines/curriculum/curriculum-api'
import { invalidateCurriculum } from '@/features/disciplines/curriculum/curriculum-keys'
import type {
  CreateTopicExclusionVariables,
  DeleteTopicExclusionVariables,
  LinkTopicGroupInput,
  UnlinkTopicGroupVariables,
  UpdateDisciplineTopicGroupVariables,
} from '@/features/disciplines/curriculum/curriculum-types'

/**
 * Links a catalog group to a discipline and refreshes curriculum lists.
 * @param disciplineId - Discipline receiving the link.
 * @returns The link mutation.
 */
export function useLinkTopicGroup(disciplineId: string) {
  // Cache used to refresh links after create.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: LinkTopicGroupInput) =>
      linkTopicGroup(disciplineId, input),
    onSuccess: () => invalidateCurriculum(client, disciplineId),
  })
}

/**
 * Updates a curriculum link and refreshes curriculum lists.
 * @returns The update mutation.
 */
export function useUpdateDisciplineTopicGroup() {
  // Cache used to refresh links after save.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({
      disciplineId,
      topicGroupId,
      input,
    }: UpdateDisciplineTopicGroupVariables) =>
      updateDisciplineTopicGroup(disciplineId, topicGroupId, input),
    onSuccess: (_data, variables) =>
      invalidateCurriculum(client, variables.disciplineId),
  })
}

/**
 * Unlinks a catalog group and refreshes curriculum lists.
 * @returns The unlink mutation.
 */
export function useUnlinkTopicGroup() {
  // Cache used to drop the link from open lists.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ disciplineId, topicGroupId }: UnlinkTopicGroupVariables) =>
      unlinkTopicGroup(disciplineId, topicGroupId),
    onSuccess: (_data, variables) =>
      invalidateCurriculum(client, variables.disciplineId),
  })
}

/**
 * Adds a topic exclusion and refreshes exclusion lists.
 * @returns The create mutation.
 */
export function useCreateTopicExclusion() {
  // Cache used to refresh exclusions after create.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ disciplineId, input }: CreateTopicExclusionVariables) =>
      createTopicExclusion(disciplineId, input),
    onSuccess: (_data, variables) =>
      invalidateCurriculum(client, variables.disciplineId),
  })
}

/**
 * Removes a topic exclusion and refreshes exclusion lists.
 * @returns The delete mutation.
 */
export function useDeleteTopicExclusion() {
  // Cache used to drop the exclusion from open lists.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ disciplineId, topicId }: DeleteTopicExclusionVariables) =>
      deleteTopicExclusion(disciplineId, topicId),
    onSuccess: (_data, variables) =>
      invalidateCurriculum(client, variables.disciplineId),
  })
}
