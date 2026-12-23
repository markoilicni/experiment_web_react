import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createTopic,
  createTopicsBatch,
  deleteTopic,
  updateTopic,
  uploadTopicImage,
} from '@/features/topics/topics-api'
import { invalidateTopics } from '@/features/topics/topics-keys'
import type {
  CreateTopicVariables,
  CreateTopicsBatchVariables,
  UpdateTopicVariables,
} from '@/features/topics/topics-types'

/**
 * Creates one topic and refreshes that group's list.
 * @param topicGroupId - Group that owns the new topic.
 * @returns The create mutation.
 */
export function useCreateTopic(topicGroupId: string) {
  // Cache used to refresh lists after create.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateTopicVariables['input']) =>
      createTopic(topicGroupId, input),
    onSuccess: () => invalidateTopics(client, topicGroupId),
  })
}

/**
 * Creates many topics in one request and refreshes that group's list.
 * @param topicGroupId - Group that owns the new topics.
 * @returns The batch create mutation.
 */
export function useCreateTopicsBatch(topicGroupId: string) {
  // Cache used to refresh lists after the batch lands.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (inputs: CreateTopicsBatchVariables['inputs']) =>
      createTopicsBatch(topicGroupId, inputs),
    onSuccess: () => invalidateTopics(client, topicGroupId),
  })
}

/**
 * Updates a topic and refreshes lists for its group.
 * @param topicGroupId - Group shown on the admin page (topic group is fixed).
 * @returns The update mutation.
 */
export function useUpdateTopic(topicGroupId: string) {
  // Cache used to refresh list and detail after save.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateTopicVariables) =>
      updateTopic(id, input),
    onSuccess: () => invalidateTopics(client, topicGroupId),
  })
}

/**
 * Uploads one topic image. Content is saved separately by the editor.
 * @returns The upload mutation.
 */
export function useUploadTopicImage() {
  return useMutation({
    mutationFn: ({ topicId, file }: { topicId: string; file: File }) =>
      uploadTopicImage(topicId, file),
  })
}

/**
 * Deletes a topic and refreshes that group's list.
 * @param topicGroupId - Group shown on the admin page.
 * @returns The delete mutation.
 */
export function useDeleteTopic(topicGroupId: string) {
  // Cache used to drop the deleted row from open lists.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTopic(id),
    onSuccess: () => invalidateTopics(client, topicGroupId),
  })
}
