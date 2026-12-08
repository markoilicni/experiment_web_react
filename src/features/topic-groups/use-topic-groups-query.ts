import { useQuery } from '@tanstack/react-query'
import {
  getTopicGroup,
  listTopicGroups,
} from '@/features/topic-groups/topic-groups-api'
import { topicGroupsKeys } from '@/features/topic-groups/topic-groups-keys'

/**
 * Loads the shared topic-group catalog.
 * @returns The list query result.
 */
export function useTopicGroupsQuery() {
  return useQuery({
    queryKey: topicGroupsKeys.list(),
    queryFn: listTopicGroups,
  })
}

/**
 * Loads one topic group when an id is present.
 * @param id - Topic group id, or empty while the screen is closed.
 * @returns The detail query result.
 */
export function useTopicGroupQuery(id: string) {
  return useQuery({
    queryKey: topicGroupsKeys.detail(id),
    queryFn: () => getTopicGroup(id),
    enabled: id.length > 0,
  })
}
