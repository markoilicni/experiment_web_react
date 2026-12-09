import { describe, expect, it } from 'vitest'
import { topicsColumns } from '@/pages/topics/topics-columns'

describe('topicsColumns', () => {
  it('exposes name, slug, description, level, isPdp, and needsContentUpdate', () => {
    expect(topicsColumns().map((column) => column.id)).toEqual([
      'name',
      'slug',
      'description',
      'level',
      'isPdp',
      'needsContentUpdate',
    ])
  })
})
