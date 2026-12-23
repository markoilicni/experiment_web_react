import { apiFetch } from '@/shared/api/client'
import type { TopicImageUpload } from '@/features/topics/topic-content/topic-image-upload'
import type {
  CreateTopicInput,
  Topic,
  UpdateTopicInput,
} from '@/features/topics/topics-types'

/**
 * Loads every topic in one shared catalog group.
 * API order is `isPdp` desc, then `createdAt` desc.
 * @param topicGroupId - Catalog group id from the route.
 * @returns Topics in that group.
 */
export function listTopics(topicGroupId: string) {
  return apiFetch<Topic[]>(`/api/v1/topic-groups/${topicGroupId}/topics`)
}

/**
 * Loads one topic by id.
 * @param id - Topic id from the list or a deep link.
 * @returns That topic.
 */
export function getTopic(id: string) {
  return apiFetch<Topic>(`/api/v1/topics/${id}`)
}

/**
 * Loads one topic by its unique slug.
 * @param slug - Canonical topic slug from `/topics/:slug`.
 * @returns That topic, including content JSON.
 */
export function getTopicBySlug(slug: string) {
  return apiFetch<Topic>(`/api/v1/topics/by-slug/${encodeURIComponent(slug)}`)
}

/**
 * Creates one topic under a catalog group. SUPER UI; API also allows PDP.
 * @param topicGroupId - Group that owns the new topic.
 * @param input - Name, level, and optional description / isPdp / content.
 * @returns The created topic.
 */
export function createTopic(topicGroupId: string, input: CreateTopicInput) {
  return apiFetch<Topic>(`/api/v1/topic-groups/${topicGroupId}/topics`, {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

/**
 * Creates many topics in one transaction under a catalog group.
 * @param topicGroupId - Group that owns the new topics.
 * @param inputs - Create bodies. The whole batch fails on any name collision.
 * @returns The created topics.
 */
export function createTopicsBatch(
  topicGroupId: string,
  inputs: CreateTopicInput[],
) {
  return apiFetch<Topic[]>(
    `/api/v1/topic-groups/${topicGroupId}/topics/batch`,
    {
      method: 'POST',
      body: JSON.stringify(inputs),
    },
  )
}

/**
 * Patches one topic. Topic group stays fixed in this admin UI.
 * @param id - Topic being edited.
 * @param input - Fields this save changes.
 * @returns The updated topic.
 */
export function updateTopic(id: string, input: UpdateTopicInput) {
  return apiFetch<Topic>(`/api/v1/topics/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  })
}

/**
 * Deletes a topic.
 * @param id - Topic to delete.
 * @returns Nothing when delete succeeds.
 */
export function deleteTopic(id: string) {
  return apiFetch<void>(`/api/v1/topics/${id}`, {
    method: 'DELETE',
  })
}

/**
 * Uploads one SVG, PNG, or JPEG for a topic. Does not edit `content.images`.
 * @param topicId - Topic that owns the stored file name prefix.
 * @param file - Image chosen in the content editor.
 * @returns The stored name and public URL.
 */
export function uploadTopicImage(topicId: string, file: File) {
  // Multipart body expected by FileInterceptor('file').
  const body = new FormData()
  body.append('file', file)
  return apiFetch<TopicImageUpload>(`/api/v1/topics/${topicId}/images`, {
    method: 'POST',
    body,
  })
}
