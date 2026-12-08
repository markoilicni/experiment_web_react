import { useQuery } from '@tanstack/react-query'
import {
  getDiscipline,
  listDisciplines,
} from '@/features/disciplines/disciplines-api'
import { disciplinesKeys } from '@/features/disciplines/disciplines-keys'

/**
 * Loads the full disciplines catalog.
 * @returns The list query result.
 */
export function useDisciplinesQuery() {
  return useQuery({
    queryKey: disciplinesKeys.list(),
    queryFn: listDisciplines,
  })
}

/**
 * Loads one discipline when an id is present.
 * @param id - Discipline id, or empty while the screen is closed.
 * @returns The detail query result.
 */
export function useDisciplineQuery(id: string) {
  return useQuery({
    queryKey: disciplinesKeys.detail(id),
    queryFn: () => getDiscipline(id),
    enabled: id.length > 0,
  })
}
