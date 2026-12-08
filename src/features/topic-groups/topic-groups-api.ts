import { apiFetch } from '@/shared/api/client'
import type {
  CreateTopicGroupInput,
  TopicGroup,
  UpdateTopicGroupInput,
} from '@/features/topic-groups/topic-groups-types'

/**
 * Loads every shared topic group.
 * @returns The catalog list.
 */
export function listTopicGroups() {
  return apiFetch<TopicGroup[]>('/api/v1/topic-groups')
}

/**
 * Loads one topic group.
 * @param id - Topic group id from the list or the route.
 * @returns That group.
 */
export function getTopicGroup(id: string) {
  return apiFetch<TopicGroup>(`/api/v1/topic-groups/${id}`)
}

/**
 * Creates a shared topic group. SUPER only on the API create path.
 * @param input - Name and optional description.
 * @returns The created group.
 */
export function createTopicGroup(input: CreateTopicGroupInput) {
  return apiFetch<TopicGroup>('/api/v1/topic-groups', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

/**
 * Patches one topic group.
 * @param id - Group being edited.
 * @param input - Fields this save changes.
 * @returns The updated group.
 */
export function updateTopicGroup(id: string, input: UpdateTopicGroupInput) {
  return apiFetch<TopicGroup>(`/api/v1/topic-groups/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  })
}

/**
 * Deletes a topic group.
 * The API returns 409 when topics exist or the group is still linked.
 * @param id - Group to delete.
 * @returns Nothing when delete succeeds.
 */
export function deleteTopicGroup(id: string) {
  return apiFetch<void>(`/api/v1/topic-groups/${id}`, {
    method: 'DELETE',
  })
}
