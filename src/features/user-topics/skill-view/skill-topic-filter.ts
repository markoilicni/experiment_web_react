import {
  filterEffectiveTopics,
  type EffectiveLinkFields,
  type EffectiveTopicCandidate,
} from '@/features/user-topics/skill-view/effective-topics'
import {
  orderTopicsForSkillView,
  type SkillViewOrderTopic,
} from '@/features/user-topics/skill-view/order-topics-for-skill-view'

/** Checked-axis choice for the skill accordion filter bar. */
export type SkillCheckedFilter = 'all' | 'checked' | 'unchecked'

/** Active PDP and checked filters for the discipline skill accordion. */
export type SkillTopicFilter = {
  pdpOnly: boolean
  checked: SkillCheckedFilter
}

/** Topic fields used when applying the skill accordion filters. */
export type SkillFilterTopic = {
  id: string
  isPdp: boolean
}

/**
 * Filter with every axis cleared.
 * @returns The default ALL filter.
 */
export function emptySkillTopicFilter(): SkillTopicFilter {
  return { pdpOnly: false, checked: 'all' }
}

/**
 * True when PDP, CHECKED, or NOT CHECKED is narrowing the list.
 * @param filter - Current skill accordion filter.
 * @returns True when the list is filtered.
 */
export function isSkillTopicFilterActive(filter: SkillTopicFilter): boolean {
  return filter.pdpOnly || filter.checked !== 'all'
}

/**
 * Whether one topic stays visible under the current filters.
 * PDP and checked axes combine as an intersection.
 * @param topic - Topic id and PDP flag.
 * @param filter - Current skill accordion filter.
 * @param checkedTopicIds - Topic ids the subject currently has checked.
 * @returns True when the topic matches every active axis.
 */
export function topicMatchesSkillFilter(
  topic: SkillFilterTopic,
  filter: SkillTopicFilter,
  checkedTopicIds: ReadonlySet<string>,
): boolean {
  if (filter.pdpOnly && !topic.isPdp) {
    return false
  }
  // True when this topic is already a checked skill.
  const checked = checkedTopicIds.has(topic.id)
  if (filter.checked === 'checked' && !checked) {
    return false
  }
  if (filter.checked === 'unchecked' && checked) {
    return false
  }
  return true
}

/**
 * Keeps topics that match the skill accordion filters, in the given order.
 * @param topics - Topics already limited to the effective curriculum set.
 * @param filter - Current skill accordion filter.
 * @param checkedTopicIds - Topic ids the subject currently has checked.
 * @returns Topics that remain visible.
 */
export function filterSkillTopics<T extends SkillFilterTopic>(
  topics: readonly T[],
  filter: SkillTopicFilter,
  checkedTopicIds: ReadonlySet<string>,
): T[] {
  return topics.filter((topic) =>
    topicMatchesSkillFilter(topic, filter, checkedTopicIds),
  )
}

/** Topic fields needed to build the visible skill list for one group. */
export type SkillViewFilterTopic = SkillFilterTopic &
  SkillViewOrderTopic &
  EffectiveTopicCandidate

/**
 * Effective topics for one group, in skill-view order, then narrowed by filters.
 * @param topics - Catalog topics loaded for the linked group.
 * @param link - Curriculum link for that group.
 * @param excludedTopicIds - Topic ids excluded for this discipline.
 * @param filter - Current skill accordion filter.
 * @param checkedTopicIds - Topic ids the subject currently has checked.
 * @returns Visible topics for that group.
 */
export function skillGroupTopicsForView<T extends SkillViewFilterTopic>(
  topics: readonly T[],
  link: EffectiveLinkFields,
  excludedTopicIds: ReadonlySet<string>,
  filter: SkillTopicFilter,
  checkedTopicIds: ReadonlySet<string>,
): T[] {
  // Curriculum-visible topics, PDP first, then lower level.
  const ordered = orderTopicsForSkillView(
    filterEffectiveTopics(topics, link, excludedTopicIds),
  )
  return filterSkillTopics(ordered, filter, checkedTopicIds)
}
