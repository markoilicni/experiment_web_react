import { apiFetch } from '@/shared/api/client'
import type {
  CreateTopicExclusionInput,
  DisciplineTopicGroupLink,
  LinkTopicGroupInput,
  TopicDisciplineExclusion,
  UpdateDisciplineTopicGroupInput,
} from '@/features/disciplines/curriculum/curriculum-types'
import { listTopics } from '@/features/topics/topics-api'

/**
 * Lists curriculum links for one discipline. PDP links come first.
 * @param disciplineId - Discipline whose links are listed.
 * @returns The link rows with nested topic groups.
 */
export function listDisciplineTopicGroups(disciplineId: string) {
  return apiFetch<DisciplineTopicGroupLink[]>(
    `/api/v1/disciplines/${disciplineId}/topic-groups`,
  )
}

/**
 * Links a shared catalog group to a discipline.
 * @param disciplineId - Discipline receiving the link.
 * @param input - Topic group id plus optional maxLevel and isPdp.
 * @returns The created link.
 */
export function linkTopicGroup(
  disciplineId: string,
  input: LinkTopicGroupInput,
) {
  return apiFetch<DisciplineTopicGroupLink>(
    `/api/v1/disciplines/${disciplineId}/topic-groups`,
    {
      method: 'POST',
      body: JSON.stringify(input),
    },
  )
}

/**
 * Updates maxLevel / isPdp on an existing curriculum link.
 * @param disciplineId - Discipline that owns the link.
 * @param topicGroupId - Linked catalog group id.
 * @param input - Fields to change.
 * @returns The updated link.
 */
export function updateDisciplineTopicGroup(
  disciplineId: string,
  topicGroupId: string,
  input: UpdateDisciplineTopicGroupInput,
) {
  return apiFetch<DisciplineTopicGroupLink>(
    `/api/v1/disciplines/${disciplineId}/topic-groups/${topicGroupId}`,
    {
      method: 'PATCH',
      body: JSON.stringify(input),
    },
  )
}

/**
 * Unlinks a topic group from a discipline.
 * @param disciplineId - Discipline that owns the link.
 * @param topicGroupId - Linked catalog group id.
 * @returns Nothing when unlink succeeds.
 */
export function unlinkTopicGroup(disciplineId: string, topicGroupId: string) {
  return apiFetch<void>(
    `/api/v1/disciplines/${disciplineId}/topic-groups/${topicGroupId}`,
    { method: 'DELETE' },
  )
}

/**
 * Lists topic exclusions for one discipline.
 * @param disciplineId - Discipline whose exclusions are listed.
 * @returns The exclusion rows with nested topics.
 */
export function listTopicExclusions(disciplineId: string) {
  return apiFetch<TopicDisciplineExclusion[]>(
    `/api/v1/disciplines/${disciplineId}/topic-exclusions`,
  )
}

/**
 * Adds a topic exclusion for a discipline.
 * @param disciplineId - Discipline receiving the exclusion.
 * @param input - Topic id to hide inside a linked group.
 * @returns The created exclusion.
 */
export function createTopicExclusion(
  disciplineId: string,
  input: CreateTopicExclusionInput,
) {
  return apiFetch<TopicDisciplineExclusion>(
    `/api/v1/disciplines/${disciplineId}/topic-exclusions`,
    {
      method: 'POST',
      body: JSON.stringify(input),
    },
  )
}

/**
 * Removes a topic exclusion.
 * @param disciplineId - Discipline that owns the exclusion.
 * @param topicId - Excluded topic id.
 * @returns Nothing when delete succeeds.
 */
export function deleteTopicExclusion(disciplineId: string, topicId: string) {
  return apiFetch<void>(
    `/api/v1/disciplines/${disciplineId}/topic-exclusions/${topicId}`,
    { method: 'DELETE' },
  )
}

/**
 * Lists topics in one shared catalog group (for exclusion pickers).
 * Delegates to the topics feature so both screens share one endpoint wrapper.
 * @param topicGroupId - Catalog group id.
 * @returns Topics in that group.
 */
export function listTopicsInGroup(topicGroupId: string) {
  return listTopics(topicGroupId)
}
