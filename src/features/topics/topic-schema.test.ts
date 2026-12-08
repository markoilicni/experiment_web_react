import { describe, expect, it } from 'vitest'
import {
  toCreateTopicInput,
  toCreateTopicInputs,
  toUpdateTopicInput,
  topicBatchSchema,
  topicSchema,
} from '@/features/topics/topic-schema'

describe('topicSchema', () => {
  it('requires a non-blank name and level 1–7', () => {
    expect(
      topicSchema.safeParse({
        name: '  ',
        description: '',
        level: 3,
        isPdp: false,
      }).success,
    ).toBe(false)
    expect(
      topicSchema.safeParse({
        name: 'Closures',
        description: '',
        level: 0,
        isPdp: false,
      }).success,
    ).toBe(false)
    expect(
      topicSchema.safeParse({
        name: 'Closures',
        description: '',
        level: 8,
        isPdp: false,
      }).success,
    ).toBe(false)
    expect(
      topicSchema.safeParse({
        name: 'Closures',
        description: '',
        level: 3,
        isPdp: true,
      }).success,
    ).toBe(true)
  })
})

describe('toCreateTopicInput', () => {
  it('omits a blank description and keeps level and isPdp', () => {
    expect(
      toCreateTopicInput({
        name: ' Closures ',
        description: '  ',
        level: 3,
        isPdp: true,
      }),
    ).toEqual({ name: 'Closures', level: 3, isPdp: true })
  })
})

describe('toUpdateTopicInput', () => {
  it('sends null when description is cleared', () => {
    expect(
      toUpdateTopicInput({
        name: 'Closures',
        description: '  ',
        level: 2,
        isPdp: false,
      }),
    ).toEqual({
      name: 'Closures',
      description: null,
      level: 2,
      isPdp: false,
    })
  })
})

describe('topicBatchSchema', () => {
  it('requires at least one row and maps create bodies', () => {
    expect(topicBatchSchema.safeParse({ rows: [] }).success).toBe(false)
    // One valid row for the mapper.
    const values = {
      rows: [
        {
          name: 'A',
          description: '',
          level: 1,
          isPdp: false,
        },
      ],
    }
    expect(topicBatchSchema.safeParse(values).success).toBe(true)
    expect(toCreateTopicInputs(values)).toEqual([
      { name: 'A', level: 1, isPdp: false },
    ])
  })
})
