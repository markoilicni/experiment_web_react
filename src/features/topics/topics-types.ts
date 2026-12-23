/** Shared catalog topic from list, get, create, and update. */
export type Topic = {
  id: string
  name: string
  slug: string
  description: string | null
  level: number
  isPdp: boolean
  content: unknown | null
  needsContentUpdate: boolean
  contentUpdateNote: string | null
  topicGroupId: string
  createdAt: string
  updatedAt: string
}

/** Body for `POST /api/v1/topic-groups/:topicGroupId/topics`. */
export type CreateTopicInput = {
  name: string
  level: number
  slug?: string
  description?: string
  isPdp?: boolean
  content?: unknown
}

/** Body for `PATCH /api/v1/topics/:id` fields used by this admin UI. */
export type UpdateTopicInput = {
  name?: string
  slug?: string
  description?: string | null
  level?: number
  isPdp?: boolean
  needsContentUpdate?: boolean
  contentUpdateNote?: string | null
  /** Documented lesson JSON, or null to clear stored content. */
  content?: unknown
}

/** Identifies the topic and the patch to send. */
export type UpdateTopicVariables = {
  id: string
  input: UpdateTopicInput
}

/** Identifies the group that owns new topics and the create body. */
export type CreateTopicVariables = {
  topicGroupId: string
  input: CreateTopicInput
}

/** Identifies the group and the batch of create bodies. */
export type CreateTopicsBatchVariables = {
  topicGroupId: string
  inputs: CreateTopicInput[]
}
