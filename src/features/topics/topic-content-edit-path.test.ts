import { describe, expect, it } from 'vitest'
import { topicContentEditPath } from '@/features/topics/topic-content-edit-path'

describe('topicContentEditPath', () => {
  it('points at the dedicated content editor', () => {
    expect(topicContentEditPath('group-1', 'topic-1')).toBe(
      '/topic-groups/group-1/topics/topic-1/content',
    )
  })
})
