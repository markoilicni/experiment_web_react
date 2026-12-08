import { apiFetch } from '@/shared/api/client'
import type {
  Comment,
  CommentEntityType,
  CreateCommentInput,
  UpdateCommentInput,
} from '@/features/comments/comments-types'

/**
 * Lists visible comments for one entity (flat rows with parentCommentId).
 * @param entityType - Polymorphic entity kind (`TOPIC` for this UI).
 * @param entityId - Target entity id (topic id).
 * @returns Comments oldest-first.
 */
export function listComments(entityType: CommentEntityType, entityId: string) {
  // Query string required by the list endpoint.
  const query = new URLSearchParams({ entityType, entityId })
  return apiFetch<Comment[]>(`/api/v1/comments?${query.toString()}`)
}

/**
 * Creates a top-level comment or a reply.
 * @param input - Entity target, body, and optional parent id.
 * @returns The created comment with author.
 */
export function createComment(input: CreateCommentInput) {
  return apiFetch<Comment>('/api/v1/comments', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

/**
 * Updates the body of a comment the caller authored.
 * @param id - Comment id.
 * @param input - New body.
 * @returns The updated comment.
 */
export function updateComment(id: string, input: UpdateCommentInput) {
  return apiFetch<Comment>(`/api/v1/comments/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  })
}

/**
 * Soft-deletes a comment. Authors may only delete leaves; admins hide subtrees.
 * @param id - Comment id.
 * @returns Nothing on success (204).
 */
export function deleteComment(id: string) {
  return apiFetch<void>(`/api/v1/comments/${id}`, {
    method: 'DELETE',
  })
}
