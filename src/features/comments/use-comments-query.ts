import { useQuery } from '@tanstack/react-query'
import { listComments } from '@/features/comments/comments-api'
import { commentsKeys } from '@/features/comments/comments-keys'
import type { CommentEntityType } from '@/features/comments/comments-types'

/**
 * Loads comments for one entity when both type and id are present.
 * @param entityType - Polymorphic entity kind.
 * @param entityId - Target entity id, or empty while closed.
 * @returns The list query result.
 */
export function useCommentsQuery(
  entityType: CommentEntityType,
  entityId: string,
) {
  return useQuery({
    queryKey: commentsKeys.list(entityType, entityId),
    queryFn: () => listComments(entityType, entityId),
    enabled: entityId.length > 0,
  })
}
