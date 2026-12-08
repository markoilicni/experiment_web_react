import type { TopicGroup } from '@/features/topic-groups'

/** Nested topic summary used when listing exclusions. */
export type CurriculumTopic = {
  id: string
  name: string
  description: string | null
  level: number
  isPdp: boolean
  topicGroupId: string
}

/** One curriculum link from a discipline to a shared topic group. */
export type DisciplineTopicGroupLink = {
  id: string
  disciplineId: string
  topicGroupId: string
  maxLevel: number | null
  isPdp: boolean
  createdAt: string
  updatedAt: string
  topicGroup: TopicGroup
}

/** Body for linking a catalog group to a discipline. */
export type LinkTopicGroupInput = {
  topicGroupId: string
  maxLevel?: number | null
  isPdp?: boolean
}

/** Body for editing link `maxLevel` / `isPdp`. */
export type UpdateDisciplineTopicGroupInput = {
  maxLevel?: number | null
  isPdp?: boolean
}

/** Identifies the discipline, linked group, and patch. */
export type UpdateDisciplineTopicGroupVariables = {
  disciplineId: string
  topicGroupId: string
  input: UpdateDisciplineTopicGroupInput
}

/** Identifies the discipline and linked group to unlink. */
export type UnlinkTopicGroupVariables = {
  disciplineId: string
  topicGroupId: string
}

/** One topic excluded from a discipline inside a linked group. */
export type TopicDisciplineExclusion = {
  id: string
  disciplineId: string
  topicId: string
  createdAt: string
  updatedAt: string
  topic: CurriculumTopic
}

/** Body for adding a topic exclusion. */
export type CreateTopicExclusionInput = {
  topicId: string
}

/** Identifies the discipline and topic for exclusion create. */
export type CreateTopicExclusionVariables = {
  disciplineId: string
  input: CreateTopicExclusionInput
}

/** Identifies the discipline and topic for exclusion delete. */
export type DeleteTopicExclusionVariables = {
  disciplineId: string
  topicId: string
}
