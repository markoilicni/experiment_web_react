import type { Discipline } from '@/features/disciplines'
import type { DataViewFilter } from '@/shared/data-view'

/**
 * Client-side name filter for the loaded disciplines list.
 * @returns The single text filter field.
 */
export function disciplinesFilterFields(): DataViewFilter<Discipline>[] {
  return [
    {
      id: 'name',
      label: 'Name',
      kind: 'text',
      getValue: (row) => row.name,
    },
  ]
}
