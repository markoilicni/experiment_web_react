import { describe, expect, it } from 'vitest'
import {
  emptySkillTopicFilter,
  filterSkillTopics,
  isSkillTopicFilterActive,
  skillGroupTopicsForView,
  topicMatchesSkillFilter,
} from '@/features/user-topics/skill-view/skill-topic-filter'

/**
 * Builds a skill-filter fixture.
 * @param id - Topic id.
 * @param isPdp - Whether the topic is a PDP topic.
 * @param level - Topic level.
 * @returns A row for filter tests.
 */
function topic(id: string, isPdp: boolean, level: number) {
  return { id, isPdp, level, topicGroupId: 'g1' }
}

describe('isSkillTopicFilterActive', () => {
  it('is false only for the ALL default', () => {
    expect(isSkillTopicFilterActive(emptySkillTopicFilter())).toBe(false)
    expect(isSkillTopicFilterActive({ pdpOnly: true, checked: 'all' })).toBe(
      true,
    )
    expect(
      isSkillTopicFilterActive({ pdpOnly: false, checked: 'checked' }),
    ).toBe(true)
  })
})

describe('topicMatchesSkillFilter', () => {
  // Subject has only t-checked marked.
  const checkedIds = new Set(['t-checked'])

  it('keeps every topic when no filter is active', () => {
    expect(
      topicMatchesSkillFilter(
        { id: 'plain', isPdp: false },
        emptySkillTopicFilter(),
        checkedIds,
      ),
    ).toBe(true)
  })

  it('keeps only PDP topics when PDP is on', () => {
    // PDP-only filter.
    const filter = { pdpOnly: true, checked: 'all' as const }
    expect(
      topicMatchesSkillFilter({ id: 'pdp', isPdp: true }, filter, checkedIds),
    ).toBe(true)
    expect(
      topicMatchesSkillFilter(
        { id: 'plain', isPdp: false },
        filter,
        checkedIds,
      ),
    ).toBe(false)
  })

  it('intersects PDP with checked or not checked', () => {
    expect(
      topicMatchesSkillFilter(
        { id: 't-checked', isPdp: true },
        { pdpOnly: true, checked: 'checked' },
        checkedIds,
      ),
    ).toBe(true)
    expect(
      topicMatchesSkillFilter(
        { id: 't-checked', isPdp: false },
        { pdpOnly: true, checked: 'checked' },
        checkedIds,
      ),
    ).toBe(false)
    expect(
      topicMatchesSkillFilter(
        { id: 't-open', isPdp: true },
        { pdpOnly: true, checked: 'unchecked' },
        checkedIds,
      ),
    ).toBe(true)
  })
})

describe('filterSkillTopics', () => {
  it('keeps relative order of matching topics', () => {
    // Mixed PDP and checked topics, already in skill-view order.
    const topics = [
      topic('pdp-checked', true, 1),
      topic('pdp-open', true, 2),
      topic('plain-checked', false, 1),
    ]
    expect(
      filterSkillTopics(
        topics,
        { pdpOnly: true, checked: 'checked' },
        new Set(['pdp-checked', 'plain-checked']),
      ).map((row) => row.id),
    ).toEqual(['pdp-checked'])
  })
})

describe('skillGroupTopicsForView', () => {
  it('applies curriculum limits, skill order, then filters', () => {
    // Catalog rows including one above maxLevel and one excluded.
    const topics = [
      topic('plain-low', false, 1),
      topic('pdp-high', true, 3),
      topic('pdp-over', true, 5),
      topic('pdp-excluded', true, 2),
    ]
    expect(
      skillGroupTopicsForView(
        topics,
        { topicGroupId: 'g1', maxLevel: 3 },
        new Set(['pdp-excluded']),
        { pdpOnly: true, checked: 'all' },
        new Set(),
      ).map((row) => row.id),
    ).toEqual(['pdp-high'])
  })
})
