import type { QueryClient } from '@tanstack/react-query'

/**
 * Cache keys for discipline queries.
 * A write invalidates `all`, which refreshes the list and an open detail.
 */
export const disciplinesKeys = {
  /** Root key shared by every disciplines query. */
  all: ['disciplines'] as const,

  /** Key for the full disciplines catalog list. */
  list: () => [...disciplinesKeys.all, 'list'] as const,

  /**
   * Key for one discipline.
   * @param id - Discipline id from the API.
   * @returns The key for that discipline.
   */
  detail(id: string) {
    return [...disciplinesKeys.all, 'detail', id] as const
  },
}

/**
 * Marks every disciplines query stale so open screens refetch.
 * @param client - The shared query cache.
 * @returns The invalidation promise.
 */
export function invalidateDisciplines(client: QueryClient) {
  return client.invalidateQueries({ queryKey: disciplinesKeys.all })
}
