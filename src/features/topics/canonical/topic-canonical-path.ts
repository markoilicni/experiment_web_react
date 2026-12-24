/** Query key that remembers the discipline skill page a topic was opened from. */
export const FROM_DISCIPLINE_QUERY = 'fromDiscipline'

/**
 * Builds `/topics/:slug`, optionally keeping the discipline return path.
 * @param slug - Canonical topic slug.
 * @param fromDisciplineId - Discipline id from the skill accordion, if any.
 * @returns The topic path, with `fromDiscipline` when a return id is present.
 */
export function topicCanonicalPath(
  slug: string,
  fromDisciplineId?: string | null,
): string {
  // Path for the public canonical topic page.
  const path = `/topics/${slug}`
  // Trimmed return id, or empty when View was not opened from a discipline.
  const disciplineId = fromDisciplineId?.trim() ?? ''
  if (disciplineId.length === 0) {
    return path
  }
  // Query that lets the topic page link back to the skill accordion.
  const query = new URLSearchParams({
    [FROM_DISCIPLINE_QUERY]: disciplineId,
  })
  return `${path}?${query.toString()}`
}

/**
 * Builds `/my/disciplines/:disciplineId`.
 * @param disciplineId - Discipline whose skill accordion should reopen.
 * @returns The discipline skill path.
 */
export function disciplineSkillPath(disciplineId: string): string {
  return `/my/disciplines/${disciplineId}`
}

/**
 * Reads a non-empty `fromDiscipline` query value.
 * @param search - `location.search`, with or without the leading `?`.
 * @returns The discipline id, or null when the query is missing or blank.
 */
export function readFromDisciplineId(search: string): string | null {
  // Raw query value from the topic page URL.
  const value =
    new URLSearchParams(
      search.startsWith('?') ? search.slice(1) : search,
    ).get(FROM_DISCIPLINE_QUERY) ?? ''
  // Trimmed id used for the back link.
  const disciplineId = value.trim()
  return disciplineId.length > 0 ? disciplineId : null
}
