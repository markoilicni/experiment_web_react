import type { DisciplineTopicGroupLink } from '@/features/disciplines/curriculum/curriculum-types'
import type { DataViewColumn } from '@/shared/data-view'

/**
 * Columns for curriculum links on a discipline.
 * @returns Name, max level, and PDP flag columns.
 */
export function curriculumColumns(): DataViewColumn<DisciplineTopicGroupLink>[] {
  return [
    {
      id: 'name',
      header: 'Topic group',
      cell: (row) => row.topicGroup.name,
    },
    {
      id: 'maxLevel',
      header: 'Max level',
      cell: (row) => (row.maxLevel == null ? 'All' : String(row.maxLevel)),
    },
    {
      id: 'isPdp',
      header: 'PDP link',
      cell: (row) => (row.isPdp ? 'Yes' : 'No'),
    },
  ]
}
