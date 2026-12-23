import { describe, expect, it } from 'vitest'
import { topicNeighbors } from '@/features/topics/canonical/topic-neighbors'
import type { Topic } from '@/features/topics/topics-types'

/**
 * Builds a topic fixture identified by slug.
 * @param slug - Topic slug used as id and name.
 * @returns A topic row for neighbor tests.
 */
function topic(slug: string): Topic {
  return {
    id: slug,
    name: slug,
    slug,
    description: null,
    level: 1,
    isPdp: false,
    content: null,
    needsContentUpdate: false,
    contentUpdateNote: null,
    topicGroupId: 'group-1',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  }
}

describe('topicNeighbors', () => {
  // Ordered group used by every case.
  const ordered = [topic('one'), topic('two'), topic('three')]

  it('returns both neighbors in the middle of the group', () => {
    expect(topicNeighbors(ordered, 'two')).toEqual({
      prev: ordered[0],
      next: ordered[2],
    })
  })

  it('returns a null neighbor at each edge', () => {
    expect(topicNeighbors(ordered, 'one')).toEqual({
      prev: null,
      next: ordered[1],
    })
    expect(topicNeighbors(ordered, 'three')).toEqual({
      prev: ordered[1],
      next: null,
    })
  })

  it('returns nulls when the slug is not in the list', () => {
    expect(topicNeighbors(ordered, 'missing')).toEqual({
      prev: null,
      next: null,
    })
  })
})
