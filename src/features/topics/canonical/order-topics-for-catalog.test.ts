import { describe, expect, it } from 'vitest'
import { orderTopicsForCatalog } from '@/features/topics/canonical/order-topics-for-catalog'
import type { Topic } from '@/features/topics/topics-types'

/**
 * Builds a topic fixture with the fields catalog order cares about.
 * @param slug - Topic slug and name.
 * @param isPdp - Whether the topic is a PDP topic.
 * @returns A topic row for order tests.
 */
function topic(slug: string, isPdp: boolean): Topic {
  return {
    id: slug,
    name: slug,
    slug,
    description: null,
    level: 1,
    isPdp,
    content: null,
    needsContentUpdate: false,
    contentUpdateNote: null,
    topicGroupId: 'group-1',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  }
}

describe('orderTopicsForCatalog', () => {
  it('puts PDP topics first and keeps relative order', () => {
    // Mixed input: non-PDP, PDP, non-PDP, PDP.
    const ordered = orderTopicsForCatalog([
      topic('a', false),
      topic('b', true),
      topic('c', false),
      topic('d', true),
    ])
    expect(ordered.map((row) => row.slug)).toEqual(['b', 'd', 'a', 'c'])
  })
})
