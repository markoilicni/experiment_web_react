import { describe, expect, it } from 'vitest'
import {
  toCreateTopicGroupInput,
  toUpdateTopicGroupInput,
  topicGroupSchema,
} from '@/features/topic-groups/topic-group-schema'

describe('topicGroupSchema', () => {
  it('requires a non-blank name', () => {
    expect(
      topicGroupSchema.safeParse({ name: '  ', description: '' }).success,
    ).toBe(false)
    expect(
      topicGroupSchema.safeParse({ name: 'Core', description: '' }).success,
    ).toBe(true)
  })
})

describe('toCreateTopicGroupInput', () => {
  it('omits a blank description', () => {
    expect(
      toCreateTopicGroupInput({ name: ' Core ', description: '  ' }),
    ).toEqual({ name: 'Core' })
  })
})

describe('toUpdateTopicGroupInput', () => {
  it('sends null when description is cleared', () => {
    expect(
      toUpdateTopicGroupInput({ name: 'Core', description: '  ' }),
    ).toEqual({ name: 'Core', description: null })
  })
})
