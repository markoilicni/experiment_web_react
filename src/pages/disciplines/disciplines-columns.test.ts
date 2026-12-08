import { describe, expect, it } from 'vitest'
import { disciplinesColumns } from '@/pages/disciplines/disciplines-columns'

describe('disciplinesColumns', () => {
  it('exposes name and description', () => {
    expect(disciplinesColumns().map((column) => column.id)).toEqual([
      'name',
      'description',
    ])
  })
})
