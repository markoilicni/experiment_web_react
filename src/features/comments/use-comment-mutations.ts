import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createComment,
  deleteComment,
  updateComment,
} from '@/features/comments/comments-api'
import { invalidateComments } from '@/features/comments/comments-keys'
import type {
  CommentEntityType,
  CreateCommentInput,
  UpdateCommentVariables,
} from '@/features/comments/comments-types'

/**
 * Creates a comment and refreshes that entity's thread.
 * @returns The create mutation.
 */
export function useCreateComment() {
  // Cache used to refresh the thread after create.
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateCommentInput) => createComment(input),
    onSuccess: (_data, variables) =>
      invalidateComments(client, variables.entityType, variables.entityId),
  })
}

/**
 * Updates a comment body and refreshes that entity's thread.
 * @returns The update mutation.
 */
export function useUpdateComment() {
  // Cache used to refresh the thread after edit.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateCommentVariables) =>
      updateComment(id, input),
    onSuccess: (_data, variables) =>
      invalidateComments(client, variables.entityType, variables.entityId),
  })
}

type DeleteCommentVariables = {
  id: string
  entityType: CommentEntityType
  entityId: string
}

/**
 * Soft-deletes a comment and refreshes that entity's thread.
 * @returns The delete mutation.
 */
export function useDeleteComment() {
  // Cache used to drop deleted nodes from open threads.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id }: DeleteCommentVariables) => deleteComment(id),
    onSuccess: (_data, variables) =>
      invalidateComments(client, variables.entityType, variables.entityId),
  })
}
