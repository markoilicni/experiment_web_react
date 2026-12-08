import { describe, expect, it } from 'vitest'
import { buildCommentTree } from '@/features/comments/build-comment-tree'
import type { Comment } from '@/features/comments/comments-types'

/** Builds a minimal comment row for tree tests. */
function comment(
  id: string,
  parentCommentId: string | null,
): Comment {
  return {
    id,
    body: id,
    authorId: 'a1',
    entityType: 'TOPIC',
    entityId: 't1',
    parentCommentId,
    deletedAt: null,
    createdAt: id,
    updatedAt: id,
    author: {
      id: 'a1',
      username: 'u',
      name: 'U',
      role: 'USER',
    },
  }
}

describe('buildCommentTree', () => {
  it('nests replies under parents and keeps top-level order', () => {
    // Flat list: root, reply, second root.
    const tree = buildCommentTree([
      comment('c1', null),
      comment('c1r', 'c1'),
      comment('c2', null),
    ])
    expect(tree.map((node) => node.id)).toEqual(['c1', 'c2'])
    expect(tree[0]?.replies.map((node) => node.id)).toEqual(['c1r'])
  })

  it('promotes orphans whose parent is missing', () => {
    expect(
      buildCommentTree([comment('orphan', 'missing')]).map((node) => node.id),
    ).toEqual(['orphan'])
  })
})
