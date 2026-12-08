import { describe, expect, it } from 'vitest'
import { topicsColumns } from '@/pages/topics/topics-columns'

describe('topicsColumns', () => {
  it('exposes name, description, level, and isPdp', () => {
    expect(topicsColumns().map((column) => column.id)).toEqual([
      'name',
      'description',
      'level',
      'isPdp',
    ])
  })
})
