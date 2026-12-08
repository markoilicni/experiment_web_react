import type { QueryClient } from '@tanstack/react-query'
import type { CommentEntityType } from '@/features/comments/comments-types'

/**
 * Cache keys for polymorphic comment queries.
 */
export const commentsKeys = {
  /** Root key shared by every comments query. */
  all: ['comments'] as const,

  /**
   * Key for comments on one entity.
   * @param entityType - Polymorphic entity kind.
   * @param entityId - Target entity id.
   * @returns The list key for that entity.
   */
  list(entityType: CommentEntityType, entityId: string) {
    return [...commentsKeys.all, 'list', entityType, entityId] as const
  },
}

/**
 * Marks the comment list for one entity stale.
 * @param client - The shared query cache.
 * @param entityType - Polymorphic entity kind.
 * @param entityId - Target entity id.
 * @returns The invalidation promise.
 */
export function invalidateComments(
  client: QueryClient,
  entityType: CommentEntityType,
  entityId: string,
) {
  return client.invalidateQueries({
    queryKey: commentsKeys.list(entityType, entityId),
  })
}
