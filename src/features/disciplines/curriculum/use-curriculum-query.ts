import { useQueries, useQuery } from '@tanstack/react-query'
import {
  listDisciplineTopicGroups,
  listTopicExclusions,
  listTopicsInGroup,
} from '@/features/disciplines/curriculum/curriculum-api'
import { curriculumKeys } from '@/features/disciplines/curriculum/curriculum-keys'
import type { CurriculumTopic } from '@/features/disciplines/curriculum/curriculum-types'

/**
 * Loads curriculum links for one discipline.
 * @param disciplineId - Discipline id from the route.
 * @returns The links query result.
 */
export function useDisciplineTopicGroupsQuery(disciplineId: string) {
  return useQuery({
    queryKey: curriculumKeys.links(disciplineId),
    queryFn: () => listDisciplineTopicGroups(disciplineId),
    enabled: disciplineId.length > 0,
  })
}

/**
 * Loads topic exclusions for one discipline.
 * @param disciplineId - Discipline id from the route.
 * @returns The exclusions query result.
 */
export function useTopicExclusionsQuery(disciplineId: string) {
  return useQuery({
    queryKey: curriculumKeys.exclusions(disciplineId),
    queryFn: () => listTopicExclusions(disciplineId),
    enabled: disciplineId.length > 0,
  })
}

/**
 * Loads topics for every linked group so the exclusion picker can choose one.
 * @param topicGroupIds - Linked catalog group ids.
 * @returns Flattened topics across those groups, or empty while loading.
 */
export function useLinkedGroupTopics(topicGroupIds: readonly string[]) {
  // One query per linked group. Idle when there are no links yet.
  const results = useQueries({
    queries: topicGroupIds.map((topicGroupId) => ({
      queryKey: curriculumKeys.groupTopics(topicGroupId),
      queryFn: () => listTopicsInGroup(topicGroupId),
      enabled: topicGroupId.length > 0,
    })),
  })

  // Topics from every successful group query.
  const topics: CurriculumTopic[] = []
  for (const result of results) {
    if (result.data) {
      topics.push(...result.data)
    }
  }

  // True while any group topics request is still loading.
  const isLoading = results.some((result) => result.isLoading)

  return { topics, isLoading }
}
