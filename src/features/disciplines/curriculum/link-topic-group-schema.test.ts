import { describe, expect, it } from 'vitest'
import {
  linkTopicGroupSchema,
  toLinkLevelFields,
} from '@/features/disciplines/curriculum/link-topic-group-schema'

describe('linkTopicGroupSchema', () => {
  it('accepts blank maxLevel and levels 1–7', () => {
    expect(
      linkTopicGroupSchema.safeParse({
        topicGroupId: 'g1',
        maxLevel: '',
        isPdp: false,
      }).success,
    ).toBe(true)
    expect(
      linkTopicGroupSchema.safeParse({
        topicGroupId: 'g1',
        maxLevel: '4',
        isPdp: true,
      }).success,
    ).toBe(true)
  })

  it('rejects a level outside 1–7', () => {
    expect(
      linkTopicGroupSchema.safeParse({
        topicGroupId: 'g1',
        maxLevel: '8',
        isPdp: false,
      }).success,
    ).toBe(false)
  })
})

describe('toLinkLevelFields', () => {
  it('maps blank maxLevel to null', () => {
    expect(
      toLinkLevelFields({
        topicGroupId: 'g1',
        maxLevel: '  ',
        isPdp: true,
      }),
    ).toEqual({ maxLevel: null, isPdp: true })
  })
})
