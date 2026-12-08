import type { Role } from '@/shared/auth/types'

/** Entity types the polymorphic comments API accepts. This UI only uses TOPIC. */
export type CommentEntityType = 'TOPIC'

/** Author summary nested on each comment row. */
export type CommentAuthor = {
  id: string
  username: string
  name: string
  role: Role
}

/** One comment from list/create/update (soft-deleted rows are already filtered). */
export type Comment = {
  id: string
  body: string
  authorId: string
  entityType: CommentEntityType
  entityId: string
  parentCommentId: string | null
  deletedAt: string | null
  createdAt: string
  updatedAt: string
  author: CommentAuthor
}

/** Body for `POST /api/v1/comments`. */
export type CreateCommentInput = {
  entityType: CommentEntityType
  entityId: string
  body: string
  parentCommentId?: string
}

/** Body for `PATCH /api/v1/comments/:id`. */
export type UpdateCommentInput = {
  body: string
}

/** Identifies the comment and the new body for an edit. */
export type UpdateCommentVariables = {
  id: string
  input: UpdateCommentInput
  entityType: CommentEntityType
  entityId: string
}

/** Comment node with nested replies for the threaded UI. */
export type CommentTreeNode = Comment & {
  replies: CommentTreeNode[]
}
