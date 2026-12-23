import { describe, expect, it } from 'vitest'
import {
  parseTopicContent,
  parseTopicImage,
  parseTopicResource,
} from '@/features/topics/topic-content/parse-topic-content'

/** Minimal valid lesson used as the happy-path fixture. */
const validContent = {
  summary: 'Closures keep the scope they were created in.',
  markdown: '## Overview\nA closure remembers its outer variables.',
  resources: [
    {
      title: 'MDN Closures',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures',
      why: 'Canonical explanation',
    },
  ],
}

describe('parseTopicResource', () => {
  it('keeps title, url, and optional why', () => {
    expect(
      parseTopicResource({
        title: 'MDN',
        url: 'https://example.com',
        why: 'Primary',
      }),
    ).toEqual({
      title: 'MDN',
      url: 'https://example.com',
      why: 'Primary',
    })
  })

  it('drops a row without a title or url', () => {
    expect(parseTopicResource({ title: 'MDN' })).toBeNull()
    expect(parseTopicResource({ url: 'https://example.com' })).toBeNull()
  })

  it('drops a row whose url is not http(s)', () => {
    expect(
      parseTopicResource({ title: 'Bad', url: 'javascript:alert(1)' }),
    ).toBeNull()
  })
})

describe('parseTopicImage', () => {
  it('keeps name and optional alt', () => {
    expect(parseTopicImage({ name: 'closures-1.png', alt: 'Scope' })).toEqual({
      name: 'closures-1.png',
      alt: 'Scope',
    })
  })

  it('drops a row without a file name', () => {
    expect(parseTopicImage({ alt: 'Scope' })).toBeNull()
  })
})

describe('parseTopicContent', () => {
  it('parses the documented lesson shape', () => {
    expect(parseTopicContent(validContent)).toEqual(validContent)
  })

  it('keeps optional images and skips broken rows', () => {
    expect(
      parseTopicContent({
        ...validContent,
        resources: [
          validContent.resources[0],
          { title: 'Broken' },
          'not-a-row',
        ],
        images: [
          { name: 'box-1.svg', alt: 'Box model' },
          { alt: 'missing name' },
        ],
      }),
    ).toEqual({
      ...validContent,
      images: [{ name: 'box-1.svg', alt: 'Box model' }],
    })
  })

  it('returns null when the JSON is not a lesson', () => {
    expect(parseTopicContent(null)).toBeNull()
    expect(parseTopicContent({ intro: 'old shape' })).toBeNull()
    expect(
      parseTopicContent({
        summary: 'Preview',
        markdown: '## Overview',
      }),
    ).toBeNull()
  })
})
