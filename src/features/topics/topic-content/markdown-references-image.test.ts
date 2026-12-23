import { describe, expect, it } from 'vitest'
import { markdownReferencesImage } from '@/features/topics/topic-content/markdown-references-image'

describe('markdownReferencesImage', () => {
  it('detects the file name and the public asset path', () => {
    expect(
      markdownReferencesImage(
        '![Box](/api/v1/assets/topics/box-1.svg)',
        'box-1.svg',
      ),
    ).toBe(true)
    expect(markdownReferencesImage('See box-1.svg below.', 'box-1.svg')).toBe(
      true,
    )
  })

  it('returns false when the markdown does not mention the file', () => {
    expect(markdownReferencesImage('## Overview\nNo image.', 'box-1.svg')).toBe(
      false,
    )
    expect(markdownReferencesImage('text', '')).toBe(false)
  })
})
