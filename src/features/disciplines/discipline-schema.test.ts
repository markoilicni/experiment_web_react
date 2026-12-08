import { describe, expect, it } from 'vitest'
import { disciplineSchema } from '@/features/disciplines/discipline-schema'

describe('disciplineSchema', () => {
  it('accepts a trimmed name and description', () => {
    expect(
      disciplineSchema.safeParse({
        name: ' Frontend ',
        description: ' UI track ',
      }).success,
    ).toBe(true)
  })

  it('rejects a blank name or description', () => {
    expect(
      disciplineSchema.safeParse({ name: '  ', description: 'x' }).success,
    ).toBe(false)
    expect(
      disciplineSchema.safeParse({ name: 'x', description: '  ' }).success,
    ).toBe(false)
  })
})
