import { describe, expect, it } from 'vitest'
import {
  emptyTopicContent,
  toTopicContentPayload,
  topicContentDraft,
} from '@/features/topics/topic-content/topic-content-draft'
import { topicContentEditorSchema } from '@/features/topics/topic-content/topic-content-schema'

describe('topicContentDraft', () => {
  it('returns an empty draft when content is missing', () => {
    expect(topicContentDraft(null)).toEqual(emptyTopicContent())
  })

  it('keeps images from a documented lesson', () => {
    expect(
      topicContentDraft({
        summary: 'Preview',
        markdown: '## Overview\nBody',
        resources: [],
        images: [{ name: 'box-1.svg', alt: 'Box' }],
      }),
    ).toEqual({
      summary: 'Preview',
      markdown: '## Overview\nBody',
      resources: [],
      images: [{ name: 'box-1.svg', alt: 'Box' }],
    })
  })
})

describe('toTopicContentPayload', () => {
  it('trims fields, drops blank why, and keeps images', () => {
    expect(
      toTopicContentPayload({
        summary: ' Preview ',
        markdown: ' ## Overview ',
        resources: [
          {
            title: ' MDN ',
            url: ' https://example.com ',
            why: '  ',
          },
        ],
        images: [{ name: 'box-1.svg', alt: '  ' }],
      }),
    ).toEqual({
      summary: 'Preview',
      markdown: '## Overview',
      resources: [{ title: 'MDN', url: 'https://example.com' }],
      images: [{ name: 'box-1.svg' }],
    })
  })
})

describe('topicContentEditorSchema', () => {
  it('requires summary and markdown and http(s) resource URLs', () => {
    expect(
      topicContentEditorSchema.safeParse({
        summary: '',
        markdown: '## Overview',
        resources: [],
      }).success,
    ).toBe(false)
    expect(
      topicContentEditorSchema.safeParse({
        summary: 'Preview',
        markdown: '## Overview',
        resources: [{ title: 'Bad', url: 'javascript:alert(1)', why: '' }],
      }).success,
    ).toBe(false)
    expect(
      topicContentEditorSchema.safeParse({
        summary: 'Preview',
        markdown: '## Overview',
        resources: [
          { title: 'MDN', url: 'https://example.com', why: 'Primary' },
        ],
      }).success,
    ).toBe(true)
  })
})
