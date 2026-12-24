import { describe, expect, it } from 'vitest'
import {
  emptySkillExpandSession,
  nextSkillExpandSession,
  parseSkillExpandSession,
  readSkillExpandSession,
  readSkillExpanded,
  skillExpandStorageKey,
  writeSkillExpandSession,
  writeSkillExpanded,
  type SkillExpandStorage,
} from '@/features/user-topics/skill-view/skill-expand-session'

/**
 * In-memory stand-in for `sessionStorage`.
 * @returns Storage plus the map backing it.
 */
function memoryStorage(): SkillExpandStorage & { data: Map<string, string> } {
  // Values keyed the same way `sessionStorage` would store them.
  const data = new Map<string, string>()
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value)
    },
  }
}

describe('skillExpandStorageKey', () => {
  it('keys expand state by discipline', () => {
    expect(skillExpandStorageKey('disc-1')).toBe('skill-expand:disc-1')
  })
})

describe('parseSkillExpandSession', () => {
  it('returns an empty session for missing or invalid payloads', () => {
    expect(parseSkillExpandSession(null)).toEqual(emptySkillExpandSession())
    expect(parseSkillExpandSession('')).toEqual(emptySkillExpandSession())
    expect(parseSkillExpandSession('not-json')).toEqual(
      emptySkillExpandSession(),
    )
    expect(parseSkillExpandSession('[]')).toEqual(emptySkillExpandSession())
  })

  it('keeps unique trimmed ids and drops other values', () => {
    expect(
      parseSkillExpandSession(
        JSON.stringify({
          groupIds: [' g1 ', 'g1', 3, ''],
          topicIds: ['t1', 't1', 't2'],
        }),
      ),
    ).toEqual({ groupIds: ['g1'], topicIds: ['t1', 't2'] })
  })
})

describe('nextSkillExpandSession', () => {
  it('adds and removes group and topic ids independently', () => {
    // Session after opening one group.
    const withGroup = nextSkillExpandSession(
      emptySkillExpandSession(),
      'group',
      'g1',
      true,
    )
    expect(withGroup).toEqual({ groupIds: ['g1'], topicIds: [] })

    // Session after also opening one topic.
    const withTopic = nextSkillExpandSession(withGroup, 'topic', 't1', true)
    expect(withTopic).toEqual({ groupIds: ['g1'], topicIds: ['t1'] })

    expect(nextSkillExpandSession(withTopic, 'group', 'g1', false)).toEqual({
      groupIds: [],
      topicIds: ['t1'],
    })
  })
})

describe('skill expand storage', () => {
  it('round-trips expand state for one discipline', () => {
    // Isolated tab storage for this test.
    const storage = memoryStorage()
    writeSkillExpanded('disc-1', 'group', 'g1', true, storage)
    writeSkillExpanded('disc-1', 'topic', 't9', true, storage)
    writeSkillExpanded('disc-2', 'group', 'other', true, storage)

    expect(readSkillExpanded('disc-1', 'group', 'g1', storage)).toBe(true)
    expect(readSkillExpanded('disc-1', 'topic', 't9', storage)).toBe(true)
    expect(readSkillExpanded('disc-1', 'group', 'other', storage)).toBe(false)
    expect(readSkillExpandSession('disc-2', storage)).toEqual({
      groupIds: ['other'],
      topicIds: [],
    })

    writeSkillExpanded('disc-1', 'group', 'g1', false, storage)
    expect(readSkillExpanded('disc-1', 'group', 'g1', storage)).toBe(false)
  })

  it('does not write when storage or discipline id is missing', () => {
    // Isolated tab storage that should stay empty.
    const storage = memoryStorage()
    writeSkillExpandSession('  ', { groupIds: ['g1'], topicIds: [] }, storage)
    writeSkillExpanded('disc-1', 'topic', 't1', true, null)
    expect(storage.data.size).toBe(0)
    expect(readSkillExpandSession('disc-1', null)).toEqual(
      emptySkillExpandSession(),
    )
  })
})
