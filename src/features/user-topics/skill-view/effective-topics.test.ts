import { describe, expect, it } from 'vitest'
import {
  filterEffectiveTopics,
  topicMatchesLink,
} from '@/features/user-topics/skill-view/effective-topics'

describe('topicMatchesLink', () => {
  it('requires the same topic group and respects maxLevel', () => {
    // Topic under the linked group.
    const topic = { id: 't1', level: 4, topicGroupId: 'g1' }
    expect(
      topicMatchesLink(topic, { topicGroupId: 'g1', maxLevel: null }),
    ).toBe(true)
    expect(
      topicMatchesLink(topic, { topicGroupId: 'g1', maxLevel: 4 }),
    ).toBe(true)
    expect(
      topicMatchesLink(topic, { topicGroupId: 'g1', maxLevel: 3 }),
    ).toBe(false)
    expect(
      topicMatchesLink(topic, { topicGroupId: 'g2', maxLevel: null }),
    ).toBe(false)
  })
})

describe('filterEffectiveTopics', () => {
  it('drops excluded topics and those above maxLevel', () => {
    // Catalog topics for one group.
    const topics = [
      { id: 'a', level: 2, topicGroupId: 'g1' },
      { id: 'b', level: 5, topicGroupId: 'g1' },
      { id: 'c', level: 3, topicGroupId: 'g1' },
    ]
    expect(
      filterEffectiveTopics(
        topics,
        { topicGroupId: 'g1', maxLevel: 3 },
        new Set(['c']),
      ).map((topic) => topic.id),
    ).toEqual(['a'])
  })
})
