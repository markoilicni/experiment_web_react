import { describe, expect, it } from 'vitest'
import { isSafeResourceUrl } from '@/features/topics/topic-content/safe-resource-url'

describe('isSafeResourceUrl', () => {
  it('allows http and https links', () => {
    expect(isSafeResourceUrl('https://developer.mozilla.org/')).toBe(true)
    expect(isSafeResourceUrl('http://example.com/doc')).toBe(true)
  })

  it('rejects script, relative, and blank URLs', () => {
    expect(isSafeResourceUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeResourceUrl('/docs/closures')).toBe(false)
    expect(isSafeResourceUrl('')).toBe(false)
  })
})
