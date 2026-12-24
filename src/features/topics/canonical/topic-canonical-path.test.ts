import { describe, expect, it } from 'vitest'
import {
  disciplineSkillPath,
  readFromDisciplineId,
  topicCanonicalPath,
} from '@/features/topics/canonical/topic-canonical-path'

describe('topicCanonicalPath', () => {
  it('omits the query when there is no discipline return id', () => {
    expect(topicCanonicalPath('javascript-data-types')).toBe(
      '/topics/javascript-data-types',
    )
    expect(topicCanonicalPath('javascript-data-types', '  ')).toBe(
      '/topics/javascript-data-types',
    )
  })

  it('keeps fromDiscipline so the skill page can reopen', () => {
    expect(topicCanonicalPath('javascript-data-types', 'disc-1')).toBe(
      '/topics/javascript-data-types?fromDiscipline=disc-1',
    )
  })
})

describe('readFromDisciplineId', () => {
  it('reads a trimmed id from search', () => {
    expect(readFromDisciplineId('?fromDiscipline=disc-1')).toBe('disc-1')
    expect(readFromDisciplineId('fromDiscipline=%20disc-1%20')).toBe('disc-1')
  })

  it('returns null when the query is missing or blank', () => {
    expect(readFromDisciplineId('')).toBeNull()
    expect(readFromDisciplineId('?fromDiscipline=')).toBeNull()
    expect(readFromDisciplineId('?fromDiscipline=%20')).toBeNull()
  })
})

describe('disciplineSkillPath', () => {
  it('points at the discipline skill route', () => {
    expect(disciplineSkillPath('disc-1')).toBe('/my/disciplines/disc-1')
  })
})
