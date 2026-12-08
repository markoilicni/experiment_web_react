import type { Topic } from '@/features/topics'
import type { TopicGroup } from '@/features/topic-groups'

/** Nested topic on a checked skill row, including its catalog group. */
export type UserTopicSkillTopic = Topic & {
  topicGroup: TopicGroup
}

/** Checked skill from `GET /api/v1/users/:userId/topics`. */
export type UserTopicSkill = {
  id: string
  userId: string
  topicId: string
  checked: true
  createdAt: string
  updatedAt: string
  topic: UserTopicSkillTopic
}

/** Response when unchecking a skill (`checked: false`). */
export type UserTopicUnchecked = {
  userId: string
  topicId: string
  checked: false
}

/** Body for `PUT /api/v1/users/:userId/topics/:topicId`. */
export type SetUserTopicInput = {
  checked: boolean
}

/** Identifies the subject user, topic, and checked flag for a skill write. */
export type SetUserTopicVariables = {
  userId: string
  topicId: string
  input: SetUserTopicInput
}
