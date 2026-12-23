import { describe, expect, it } from 'vitest'
import { topicAssetUrl } from '@/features/topics/topic-content/topic-asset-url'

describe('topicAssetUrl', () => {
  it('builds the public topic-image GET path', () => {
    expect(topicAssetUrl('css-box-model-1.svg')).toBe(
      '/api/v1/assets/topics/css-box-model-1.svg',
    )
  })

  it('encodes reserved characters in the file name', () => {
    expect(topicAssetUrl('name with space.png')).toBe(
      '/api/v1/assets/topics/name%20with%20space.png',
    )
  })
})
