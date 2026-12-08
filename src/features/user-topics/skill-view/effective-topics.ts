/**
 * Minimal topic fields needed to decide curriculum visibility.
 */
export type EffectiveTopicCandidate = {
  id: string
  level: number
  topicGroupId: string
}

/**
 * Link fields used when filtering topics for one group under a discipline.
 */
export type EffectiveLinkFields = {
  topicGroupId: string
  maxLevel: number | null
}

/**
 * Whether a topic is effective under one curriculum link.
 * Matches API `topicMatchesLink`: same group, and level within maxLevel
 * (null maxLevel means every level).
 * @param topic - Topic candidate from the catalog group.
 * @param link - Discipline link for that group.
 * @returns True when the topic passes the link filter.
 */
export function topicMatchesLink(
  topic: EffectiveTopicCandidate,
  link: EffectiveLinkFields,
): boolean {
  if (topic.topicGroupId !== link.topicGroupId) {
    return false
  }
  if (link.maxLevel != null && topic.level > link.maxLevel) {
    return false
  }
  return true
}

/**
 * Keeps only topics that pass the link filter and are not excluded.
 * @param topics - Topics loaded for the linked group.
 * @param link - Curriculum link for that group.
 * @param excludedTopicIds - Topic ids excluded for this discipline.
 * @returns Effective topics for the skill accordion section.
 */
export function filterEffectiveTopics<T extends EffectiveTopicCandidate>(
  topics: readonly T[],
  link: EffectiveLinkFields,
  excludedTopicIds: ReadonlySet<string>,
): T[] {
  return topics.filter(
    (topic) =>
      !excludedTopicIds.has(topic.id) && topicMatchesLink(topic, link),
  )
}
