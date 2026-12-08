import type {
  Comment,
  CommentTreeNode,
} from '@/features/comments/comments-types'

/**
 * Turns a flat comment list into a forest ordered by createdAt within each level.
 * Orphan replies (missing parent in the visible set) are treated as top-level.
 * @param comments - Flat API rows already filtered of soft-deleted nodes.
 * @returns Top-level nodes with nested `replies`.
 */
export function buildCommentTree(
  comments: readonly Comment[],
): CommentTreeNode[] {
  // Mutable nodes keyed by id while wiring parent/child links.
  const nodes = new Map<string, CommentTreeNode>()
  for (const comment of comments) {
    nodes.set(comment.id, { ...comment, replies: [] })
  }

  // Roots collected in API order (createdAt asc).
  const roots: CommentTreeNode[] = []
  for (const comment of comments) {
    // Node created in the first pass.
    const node = nodes.get(comment.id)
    if (!node) {
      continue
    }
    if (comment.parentCommentId) {
      // Parent when it is still visible after soft-delete filtering.
      const parent = nodes.get(comment.parentCommentId)
      if (parent) {
        parent.replies.push(node)
        continue
      }
    }
    roots.push(node)
  }
  return roots
}
