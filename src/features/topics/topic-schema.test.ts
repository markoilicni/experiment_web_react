import { describe, expect, it } from 'vitest'
import {
  toCreateTopicInput,
  toCreateTopicInputs,
  toUpdateTopicInput,
  topicBatchSchema,
  topicSchema,
} from '@/features/topics/topic-schema'

/** Valid catalog + flag defaults used across schema tests. */
const baseValues = {
  name: 'Closures',
  slug: '',
  description: '',
  level: 3,
  isPdp: true,
  needsContentUpdate: false,
  contentUpdateNote: '',
}

describe('topicSchema', () => {
  it('requires a non-blank name and level 1–7', () => {
    expect(
      topicSchema.safeParse({ ...baseValues, name: '  ' }).success,
    ).toBe(false)
    expect(
      topicSchema.safeParse({ ...baseValues, level: 0 }).success,
    ).toBe(false)
    expect(
      topicSchema.safeParse({ ...baseValues, level: 8 }).success,
    ).toBe(false)
    expect(topicSchema.safeParse(baseValues).success).toBe(true)
  })
})

describe('toCreateTopicInput', () => {
  it('omits a blank description and does not send content flags', () => {
    expect(
      toCreateTopicInput({
        ...baseValues,
        name: ' Closures ',
        description: '  ',
        needsContentUpdate: true,
        contentUpdateNote: 'refresh',
      }),
    ).toEqual({ name: 'Closures', level: 3, isPdp: true })
  })
})

describe('toUpdateTopicInput', () => {
  it('sends null description when cleared and includes content flags', () => {
    expect(
      toUpdateTopicInput(
        {
          ...baseValues,
          description: '  ',
          isPdp: false,
          level: 2,
          needsContentUpdate: true,
          contentUpdateNote: ' Refresh examples ',
        },
        { includeCatalogFields: true, includeContentFlags: true },
      ),
    ).toEqual({
      name: 'Closures',
      description: null,
      level: 2,
      isPdp: false,
      needsContentUpdate: true,
      contentUpdateNote: 'Refresh examples',
    })
  })

  it('includes a non-blank slug in the catalog patch', () => {
    expect(
      toUpdateTopicInput(
        { ...baseValues, slug: 'js-closures' },
        { includeCatalogFields: true, includeContentFlags: false },
      ),
    ).toMatchObject({ slug: 'js-closures' })
  })

  it('clears the note when the flag is off and can send flags alone', () => {
    expect(
      toUpdateTopicInput(
        {
          ...baseValues,
          needsContentUpdate: false,
          contentUpdateNote: 'stale note',
        },
        { includeCatalogFields: false, includeContentFlags: true },
      ),
    ).toEqual({
      needsContentUpdate: false,
      contentUpdateNote: null,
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
          slug: '',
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
