/** Kind of accordion section stored in the skill expand session. */
export type SkillExpandKind = 'group' | 'topic'

/** Expanded group and topic ids for one discipline in this browser tab. */
export type SkillExpandSession = {
  groupIds: string[]
  topicIds: string[]
}

/** Subset of `sessionStorage` used to persist skill expand state. */
export type SkillExpandStorage = {
  /**
   * Reads a stored value.
   * @param key - Storage key.
   * @returns The raw value, or null when missing.
   */
  getItem: (key: string) => string | null
  /**
   * Writes a stored value.
   * @param key - Storage key.
   * @param value - Raw JSON to store.
   */
  setItem: (key: string, value: string) => void
}

/** Prefix that keeps skill expand keys apart from other session values. */
const SKILL_EXPAND_KEY_PREFIX = 'skill-expand:'

/**
 * Builds the sessionStorage key for one discipline's expand state.
 * @param disciplineId - Discipline whose skill accordion is open.
 * @returns The session key.
 */
export function skillExpandStorageKey(disciplineId: string): string {
  return `${SKILL_EXPAND_KEY_PREFIX}${disciplineId}`
}

/**
 * Empty expand session used when nothing is stored or the payload is invalid.
 * @returns A session with no expanded groups or topics.
 */
export function emptySkillExpandSession(): SkillExpandSession {
  return { groupIds: [], topicIds: [] }
}

/**
 * Resolves the browser tab storage, or null outside the browser.
 * @returns `sessionStorage` when it exists, otherwise null.
 */
function defaultSkillExpandStorage(): SkillExpandStorage | null {
  if (typeof sessionStorage === 'undefined') {
    return null
  }
  return sessionStorage
}

/**
 * Keeps only non-empty string ids from an unknown JSON field.
 * @param value - Parsed JSON field.
 * @returns Unique ids in first-seen order.
 */
function readIdList(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return []
  }
  // Ids already accepted, used to drop duplicates.
  const seen = new Set<string>()
  // Trimmed ids that belong in the session.
  const ids: string[] = []
  for (const entry of value) {
    if (typeof entry !== 'string') {
      continue
    }
    // Trimmed id from the stored list.
    const id = entry.trim()
    if (id.length === 0 || seen.has(id)) {
      continue
    }
    seen.add(id)
    ids.push(id)
  }
  return ids
}

/**
 * Parses a stored JSON payload into an expand session.
 * Invalid JSON or a missing object becomes an empty session.
 * @param raw - Value from sessionStorage, or null.
 * @returns The parsed session.
 */
export function parseSkillExpandSession(
  raw: string | null,
): SkillExpandSession {
  if (raw == null || raw.length === 0) {
    return emptySkillExpandSession()
  }
  try {
    // Parsed storage value, expected to be `{ groupIds, topicIds }`.
    const parsed: unknown = JSON.parse(raw)
    if (parsed == null || typeof parsed !== 'object') {
      return emptySkillExpandSession()
    }
    // Object shape after the type guard.
    const record = parsed as { groupIds?: unknown; topicIds?: unknown }
    return {
      groupIds: readIdList(record.groupIds),
      topicIds: readIdList(record.topicIds),
    }
  } catch {
    return emptySkillExpandSession()
  }
}

/**
 * Reads the expand session for one discipline from the given storage.
 * @param disciplineId - Discipline whose skill accordion is open.
 * @param storage - Tab storage; defaults to `sessionStorage`.
 * @returns Stored expand ids, or an empty session.
 */
export function readSkillExpandSession(
  disciplineId: string,
  storage: SkillExpandStorage | null = defaultSkillExpandStorage(),
): SkillExpandSession {
  if (storage == null || disciplineId.trim().length === 0) {
    return emptySkillExpandSession()
  }
  return parseSkillExpandSession(
    storage.getItem(skillExpandStorageKey(disciplineId)),
  )
}

/**
 * Writes the expand session for one discipline.
 * @param disciplineId - Discipline whose skill accordion is open.
 * @param session - Expanded group and topic ids.
 * @param storage - Tab storage; defaults to `sessionStorage`.
 */
export function writeSkillExpandSession(
  disciplineId: string,
  session: SkillExpandSession,
  storage: SkillExpandStorage | null = defaultSkillExpandStorage(),
): void {
  if (storage == null || disciplineId.trim().length === 0) {
    return
  }
  storage.setItem(skillExpandStorageKey(disciplineId), JSON.stringify(session))
}

/**
 * True when the stored session has this group or topic expanded.
 * @param session - Expand session for the discipline.
 * @param kind - Whether `id` is a topic group or a topic.
 * @param id - Topic group id or topic id.
 * @returns True when that section was left open.
 */
export function isSkillExpanded(
  session: SkillExpandSession,
  kind: SkillExpandKind,
  id: string,
): boolean {
  // List that holds this kind of id.
  const ids = kind === 'group' ? session.groupIds : session.topicIds
  return ids.includes(id)
}

/**
 * Returns a copy of `session` with `id` added or removed for `kind`.
 * @param session - Expand session before the toggle.
 * @param kind - Whether `id` is a topic group or a topic.
 * @param id - Topic group id or topic id.
 * @param expanded - Desired open state.
 * @returns The session to store after the toggle.
 */
export function nextSkillExpandSession(
  session: SkillExpandSession,
  kind: SkillExpandKind,
  id: string,
  expanded: boolean,
): SkillExpandSession {
  // Current ids for this kind, copied so the input stays unchanged.
  const current =
    kind === 'group' ? [...session.groupIds] : [...session.topicIds]
  // True when the id is already stored as expanded.
  const alreadyOpen = current.includes(id)
  // Next ids after applying the desired open state.
  let nextIds = current
  if (expanded && !alreadyOpen) {
    nextIds = [...current, id]
  } else if (!expanded && alreadyOpen) {
    nextIds = current.filter((entry) => entry !== id)
  }
  if (kind === 'group') {
    return { groupIds: nextIds, topicIds: [...session.topicIds] }
  }
  return { groupIds: [...session.groupIds], topicIds: nextIds }
}

/**
 * Reads whether one group or topic is expanded for this discipline.
 * @param disciplineId - Discipline whose skill accordion is open.
 * @param kind - Whether `id` is a topic group or a topic.
 * @param id - Topic group id or topic id.
 * @param storage - Tab storage; defaults to `sessionStorage`.
 * @returns True when that section was left open in this tab.
 */
export function readSkillExpanded(
  disciplineId: string,
  kind: SkillExpandKind,
  id: string,
  storage: SkillExpandStorage | null = defaultSkillExpandStorage(),
): boolean {
  return isSkillExpanded(
    readSkillExpandSession(disciplineId, storage),
    kind,
    id,
  )
}

/**
 * Saves the open state of one group or topic for this discipline.
 * @param disciplineId - Discipline whose skill accordion is open.
 * @param kind - Whether `id` is a topic group or a topic.
 * @param id - Topic group id or topic id.
 * @param expanded - Desired open state.
 * @param storage - Tab storage; defaults to `sessionStorage`.
 */
export function writeSkillExpanded(
  disciplineId: string,
  kind: SkillExpandKind,
  id: string,
  expanded: boolean,
  storage: SkillExpandStorage | null = defaultSkillExpandStorage(),
): void {
  // Session before this toggle.
  const current = readSkillExpandSession(disciplineId, storage)
  writeSkillExpandSession(
    disciplineId,
    nextSkillExpandSession(current, kind, id, expanded),
    storage,
  )
}
