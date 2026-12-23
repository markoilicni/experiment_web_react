/** Shared catalog topic group from list, get, create, and update. */
export type TopicGroup = {
  id: string
  name: string
  /** Unique kebab-case slug used on canonical `/topic-groups/:slug` URLs. */
  slug: string
  description: string | null
  createdAt: string
  updatedAt: string
}

/** Body for `POST /api/v1/topic-groups`. Description is optional. */
export type CreateTopicGroupInput = {
  name: string
  description?: string
}

/** Body for `PATCH /api/v1/topic-groups/:id`. */
export type UpdateTopicGroupInput = {
  name?: string
  description?: string | null
}

/** Identifies the group and the patch to send. */
export type UpdateTopicGroupVariables = {
  id: string
  input: UpdateTopicGroupInput
}
