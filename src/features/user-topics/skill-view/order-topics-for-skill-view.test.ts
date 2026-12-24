import { describe, expect, it } from 'vitest'
import { orderTopicsForSkillView } from '@/features/user-topics/skill-view/order-topics-for-skill-view'

/**
 * Builds a skill-view order fixture.
 * @param id - Topic id.
 * @param isPdp - Whether the topic is a PDP topic.
 * @param level - Topic level.
 * @returns A row for order tests.
 */
function topic(id: string, isPdp: boolean, level: number) {
  return { id, isPdp, level }
}

describe('orderTopicsForSkillView', () => {
  it('puts PDP topics first, then lower levels first', () => {
    // Mixed PDP flags and levels, including a same-level pair.
    const ordered = orderTopicsForSkillView([
      topic('plain-high', false, 3),
      topic('pdp-high', true, 2),
      topic('plain-low', false, 1),
      topic('pdp-low', true, 1),
      topic('pdp-low-later', true, 1),
    ])
    expect(ordered.map((row) => row.id)).toEqual([
      'pdp-low',
      'pdp-low-later',
      'pdp-high',
      'plain-low',
      'plain-high',
    ])
  })
})
