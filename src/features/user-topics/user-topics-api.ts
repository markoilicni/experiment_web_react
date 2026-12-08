import { apiFetch } from '@/shared/api/client'
import type {
  SetUserTopicInput,
  UserTopicSkill,
  UserTopicUnchecked,
} from '@/features/user-topics/user-topics-types'

/**
 * Loads checked topic skills for a user.
 * When `disciplineId` is set, only skills effective in that discipline are returned.
 * @param userId - Subject user id.
 * @param disciplineId - Optional discipline filter from the skill-view route.
 * @returns Checked skill rows.
 */
export function listUserTopics(userId: string, disciplineId?: string) {
  // Query string when filtering to one discipline's effective topics.
  const query =
    disciplineId && disciplineId.length > 0
      ? `?disciplineId=${encodeURIComponent(disciplineId)}`
      : ''
  return apiFetch<UserTopicSkill[]>(
    `/api/v1/users/${userId}/topics${query}`,
  )
}

/**
 * Checks or unchecks one topic skill for a user.
 * @param userId - Subject user id.
 * @param topicId - Topic whose skill row is written.
 * @param input - `{ checked: true }` upserts; `false` removes the row.
 * @returns The upserted skill, or an unchecked payload.
 */
export function setUserTopic(
  userId: string,
  topicId: string,
  input: SetUserTopicInput,
) {
  return apiFetch<UserTopicSkill | UserTopicUnchecked>(
    `/api/v1/users/${userId}/topics/${topicId}`,
    {
      method: 'PUT',
      body: JSON.stringify(input),
    },
  )
}
