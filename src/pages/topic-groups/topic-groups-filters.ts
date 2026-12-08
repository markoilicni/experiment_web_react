import type { TopicGroup } from '@/features/topic-groups'
import type { DataViewFilter } from '@/shared/data-view'

/**
 * Client-side name filter for the loaded topic-group list.
 * @returns The single text filter field.
 */
export function topicGroupsFilterFields(): DataViewFilter<TopicGroup>[] {
  return [
    {
      id: 'name',
      label: 'Name',
      kind: 'text',
      getValue: (row) => row.name,
    },
  ]
}
