import type { TopicGroup } from '@/features/topic-groups'
import type { DataViewColumn } from '@/shared/data-view'

/**
 * Columns for the shared topic-group catalog table.
 * @returns Name and description columns with client sorting on name.
 */
export function topicGroupsColumns(): DataViewColumn<TopicGroup>[] {
  return [
    {
      id: 'name',
      header: 'Name',
      sortable: true,
      sortValue: (row) => row.name,
      cell: (row) => row.name,
    },
    {
      id: 'description',
      header: 'Description',
      cell: (row) => row.description ?? '',
    },
  ]
}
