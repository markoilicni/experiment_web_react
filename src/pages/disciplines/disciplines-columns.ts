import type { Discipline } from '@/features/disciplines'
import type { DataViewColumn } from '@/shared/data-view'

/**
 * Columns for the disciplines catalog table.
 * @returns Name and description columns with client sorting on name.
 */
export function disciplinesColumns(): DataViewColumn<Discipline>[] {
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
      cell: (row) => row.description,
    },
  ]
}
