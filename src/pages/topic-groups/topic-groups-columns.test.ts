import { describe, expect, it } from 'vitest'
import { topicGroupsColumns } from '@/pages/topic-groups/topic-groups-columns'

describe('topicGroupsColumns', () => {
  it('exposes name and description', () => {
    expect(topicGroupsColumns().map((column) => column.id)).toEqual([
      'name',
      'description',
    ])
  })
})
